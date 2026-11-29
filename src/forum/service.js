import { ForumError, body, id, requestKey } from "./validation.js";
const fields = `m.id,m.root_id,m.reply_to_id,m.created_at,m.edited_at,m.deleted_at,m.revision,
 CASE WHEN m.deleted_at IS NULL THEN m.body END AS body,
 CASE WHEN m.deleted_at IS NULL THEN u.username END AS username,
 (m.deleted_at IS NULL AND m.author_id=$1) AS mine,
 CASE WHEN p.deleted_at IS NULL THEN pu.username END AS reply_username,
 (SELECT count(*)::int FROM wall_messages r WHERE r.root_id=m.id) AS reply_count,
 (SELECT count(*)::int FROM forum_votes v WHERE v.message_id=m.id AND v.value=1) AS likes,
 (SELECT count(*)::int FROM forum_votes v WHERE v.message_id=m.id AND v.value=-1) AS dislikes,
 COALESCE((SELECT value FROM forum_votes v WHERE v.message_id=m.id AND v.user_id=$1),0) AS own_vote`;
const joins = `FROM wall_messages m JOIN users u ON u.id=m.author_id
 LEFT JOIN wall_messages p ON p.id=m.reply_to_id LEFT JOIN users pu ON pu.id=p.author_id`;
export function createForumService(pool) {
  async function transaction(work) {
    const c = await pool.connect();
    try {
      await c.query("BEGIN");
      const result = await work(c);
      await c.query("COMMIT");
      return result;
    } catch (e) {
      await c.query("ROLLBACK");
      throw e;
    } finally {
      c.release();
    }
  }
  async function locked(c, messageId) {
    const original = (
      await c.query(
        "SELECT COALESCE(root_id,id) AS root FROM wall_messages WHERE id=$1",
        [id(messageId)],
      )
    ).rows[0];
    if (!original) throw new ForumError(404, "Mensaje no encontrado.");
    // Todas las escrituras de un hilo bloquean primero su raíz: mismo orden de bloqueos.
    await c.query("SELECT id FROM wall_messages WHERE id=$1 FOR UPDATE", [
      original.root,
    ]);
    const m = (
      await c.query("SELECT * FROM wall_messages WHERE id=$1 FOR UPDATE", [
        messageId,
      ])
    ).rows[0];
    if (m.deleted_at)
      throw new ForumError(409, "Este mensaje ha sido eliminado.");
    return m;
  }
  function version(m, expected) {
    if (m.revision !== expected)
      throw new ForumError(
        409,
        "El mensaje ha cambiado. Revisa la versión actual antes de continuar.",
      );
  }
  function owner(m, user) {
    if (String(m.author_id) !== String(user))
      throw new ForumError(403, "Solo puedes modificar tus propios mensajes.");
  }
  return {
    async list(user, before = null) {
      if (before) id(before);
      const rows = (
        await pool.query(
          `SELECT ${fields} ${joins} WHERE m.root_id IS NULL AND ($2::bigint IS NULL OR m.id<$2) ORDER BY m.id DESC LIMIT 21`,
          [user, before],
        )
      ).rows;
      return {
        items: rows.slice(0, 20),
        next: rows.length > 20 ? rows[19].id : null,
      };
    },
    async get(user, messageId) {
      const m = (
        await pool.query(`SELECT ${fields} ${joins} WHERE m.id=$2`, [
          user,
          id(messageId),
        ])
      ).rows[0];
      if (!m) throw new ForumError(404, "Mensaje no encontrado.");
      return m;
    },
    async replies(user, rootId, after = null, focus = null) {
      id(rootId);
      if (after) id(after);
      const root = (
        await pool.query("SELECT root_id FROM wall_messages WHERE id=$1", [
          rootId,
        ])
      ).rows[0];
      if (!root || root.root_id)
        throw new ForumError(404, "Conversación no encontrada.");
      let cursor = after;
      if (focus) {
        const target = await this.get(user, focus);
        if (target.root_id !== rootId)
          throw new ForumError(
            404,
            "La respuesta no pertenece a esta conversación.",
          );
        const previous = (
          await pool.query(
            "SELECT id FROM wall_messages WHERE root_id=$1 AND id<$2 ORDER BY id DESC OFFSET 19 LIMIT 1",
            [rootId, focus],
          )
        ).rows[0];
        cursor = previous?.id ?? null;
      }
      const rows = (
        await pool.query(
          `SELECT ${fields} ${joins} WHERE m.root_id=$2 AND ($3::bigint IS NULL OR m.id>$3) ORDER BY m.id LIMIT 21`,
          [user, rootId, cursor],
        )
      ).rows;
      return {
        items: rows.slice(0, 20),
        next: rows.length > 20 ? rows[19].id : null,
        fromMiddle: Boolean(focus && cursor),
      };
    },
    async latest() {
      return (
        await pool.query(
          "SELECT COALESCE(max(id),0)::text AS latest FROM wall_messages",
        )
      ).rows[0].latest;
    },
    async create(user, text, parentId, key) {
      const content = body(text);
      requestKey(key);
      if (parentId) id(parentId);
      return transaction(async (c) => {
        // Orden de publicación confirmado, estable para cursores y detección de novedades.
        await c.query("SELECT pg_advisory_xact_lock(1515,1)");
        const old = (
          await c.query(
            "SELECT id,root_id,reply_to_id,body FROM wall_messages WHERE author_id=$1 AND request_key=$2",
            [user, key],
          )
        ).rows[0];
        if (old) {
          if (old.body !== content || old.reply_to_id !== parentId)
            throw new ForumError(
              409,
              "Este formulario ya se utilizó. Abre uno nuevo para publicar otro mensaje.",
            );
          return { id: old.id, root_id: old.root_id };
        }
        const parent = parentId ? await locked(c, parentId) : null;
        if (parent && String(parent.author_id) === String(user))
          throw new ForumError(
            403,
            "No puedes responder a tus propios mensajes. Puedes editarlos.",
          );
        const m = (
          await c.query(
            `INSERT INTO wall_messages(author_id,body,root_id,reply_to_id,request_key,created_at,updated_at)
          VALUES($1,$2,$3,$4,$5,clock_timestamp(),clock_timestamp()) RETURNING id,root_id`,
            [
              user,
              content,
              parent ? (parent.root_id ?? parent.id) : null,
              parentId,
              key,
            ],
          )
        ).rows[0];
        if (parent && String(parent.author_id) !== String(user))
          await c.query(
            "INSERT INTO notifications(recipient_id,forum_message_id) VALUES($1,$2)",
            [parent.author_id, m.id],
          );
        return m;
      });
    },
    async edit(user, messageId, text, expected) {
      const content = body(text);
      return transaction(async (c) => {
        const m = await locked(c, messageId);
        owner(m, user);
        version(m, expected);
        if (m.body !== content) {
          await c.query("DELETE FROM forum_votes WHERE message_id=$1", [m.id]);
          await c.query(
            "UPDATE wall_messages SET body=$2,edited_at=clock_timestamp(),updated_at=clock_timestamp(),revision=revision+1 WHERE id=$1",
            [m.id, content],
          );
        }
        return { id: m.id, root_id: m.root_id };
      });
    },
    async remove(user, messageId, expected) {
      return transaction(async (c) => {
        const m = await locked(c, messageId);
        owner(m, user);
        version(m, expected);
        await c.query("DELETE FROM forum_votes WHERE message_id=$1", [m.id]);
        await c.query(
          "UPDATE wall_messages SET body=NULL,deleted_at=clock_timestamp(),updated_at=clock_timestamp(),revision=revision+1 WHERE id=$1",
          [m.id],
        );
        return { id: m.id, root_id: m.root_id };
      });
    },
    async vote(user, messageId, value, expected) {
      if (![-1, 0, 1].includes(value))
        throw new ForumError(422, "Valoración no válida.");
      return transaction(async (c) => {
        const m = await locked(c, messageId);
        version(m, expected);
        if (value === 0)
          await c.query(
            "DELETE FROM forum_votes WHERE message_id=$1 AND user_id=$2",
            [m.id, user],
          );
        else
          await c.query(
            "INSERT INTO forum_votes(message_id,user_id,value) VALUES($1,$2,$3) ON CONFLICT(message_id,user_id) DO UPDATE SET value=EXCLUDED.value",
            [m.id, user, value],
          );
        return { id: m.id, root_id: m.root_id };
      });
    },
  };
}
