import { beforeAll, afterAll, test, expect } from "vitest";
import request from "supertest";
import { randomUUID } from "node:crypto";
import { foundFixture } from "../helpers/found-fixtures.js";
import { cleanupForum } from "../helpers/forum-fixtures.js";
import { createForumService } from "../../src/forum/service.js";
import { createActivityService } from "../../src/activity/service.js";
let f, g, s, activity;
const roots = [];
beforeAll(async () => {
  f = await foundFixture();
  g = await foundFixture();
  s = createForumService(f.pool);
  activity = createActivityService(f.pool);
});
afterAll(async () => {
  if (f) {
    await cleanupForum(f.pool, roots);
    await f.cleanup();
  }
  await g?.cleanup();
});
async function create(
  user = f.author,
  text = "¿Dónde está recepción?",
  parent = null,
  key = randomUUID(),
) {
  const m = await s.create(user.id, text, parent, key);
  if (!parent) roots.push(m.id);
  return m;
}
const send = (user, url, body = {}) =>
  user.agent
    .post(url)
    .type("form")
    .send({ _csrf: user.csrf, ...body });
test("FOR-01/02 sesión, CSRF, autoría, solo texto y escape", async () => {
  for (const url of [
    "/foro",
    "/foro/comentarios",
    "/foro/novedades",
    "/foro/hilo/1/respuestas",
    "/foro/mensajes/1",
  ])
    await request(f.app).get(url).expect(401);
  await request(f.app).post("/foro/comentarios").expect(401);
  await f.author.agent
    .post("/foro/comentarios")
    .type("form")
    .send({ body: "Texto", request_key: randomUUID() })
    .expect(403);
  for (const body of ["", "   ", "a".repeat(2001)])
    await send(f.author, "/foro/comentarios", {
      body,
      request_key: randomUUID(),
    }).expect(422);
  await send(f.author, "/foro/comentarios", {
    body: "Texto",
    author_id: g.author.id,
    request_key: randomUUID(),
  }).expect(422);
  await f.author.agent
    .post("/foro/comentarios")
    .field("_csrf", f.author.csrf)
    .field("body", "Texto")
    .attach("photo", Buffer.from("foto"), "foto.jpg")
    .expect(415);
  const m = await create(f.author, "<script>alert('xss')</script>");
  const html = await f.other.agent.get("/foro/hilo/" + m.id).expect(200);
  expect(html.text).toContain("&lt;script&gt;");
  expect(html.text).not.toContain("<script>alert");
  expect(html.text).not.toContain(f.author.email);
  expect(html.text).not.toContain("NombrePrivado");
  expect(html.text).toContain("No publiques anuncios");
  expect(html.headers["cache-control"]).toContain("no-store");
  const privateData = await s.get(f.other.id, m.id);
  expect(privateData).not.toHaveProperty("author_id");
  expect(privateData.mine).toBe(false);
});
test("FOR-03/09 respuestas a respuestas, destinatarios y reintento sin duplicados", async () => {
  const root = await create(),
    key = randomUUID();
  const [a, b] = await Promise.all([
    create(f.other, "En recepción", root.id, key),
    create(f.other, "En recepción", root.id, key),
  ]);
  expect(a.id).toBe(b.id);
  const nested = await create(g.author, "Gracias por la orientación", a.id);
  expect(nested.root_id).toBe(root.id);
  const notices = await activity.notifications(f.author.id);
  expect(notices.filter((n) => n.forum_message_id === a.id)).toHaveLength(1);
  expect(notices.some((n) => n.forum_message_id === nested.id)).toBe(false);
  expect(
    (await activity.notifications(f.other.id)).some(
      (n) => n.forum_message_id === nested.id,
    ),
  ).toBe(true);
  const notice = notices.find((n) => n.forum_message_id === a.id);
  await send(g.author, "/avisos/" + notice.notification_id + "/leido").expect(
    404,
  );
  await send(f.author, "/avisos/" + notice.notification_id + "/leido").expect(
    303,
  );
  expect(
    (await activity.notifications(f.author.id)).find(
      (n) => n.notification_id === notice.notification_id,
    ).read_at,
  ).not.toBeNull();
  const html = await f.author.agent.get("/avisos").expect(200);
  expect(html.text).toContain(
    "/foro/hilo/" + root.id + "?focus=" + a.id + "#mensaje-" + a.id,
  );
  expect(html.text).not.toContain("En recepción");
  const thread = await s.replies(f.author.id, root.id);
  expect(thread.items.map((x) => x.id)).toEqual([a.id, nested.id]);
  expect(thread.items[1].reply_username).toBe(f.other.username);
  const foreign = await create();
  await expect(
    s.replies(f.author.id, foreign.id, null, nested.id),
  ).rejects.toMatchObject({ status: 404 });
});
test("FOR-03 rechaza respuestas propias por HTTP y permite responder a otros dentro del hilo propio", async () => {
  const root = await create();
  const reply = await create(f.other, "En recepción", root.id);
  for (const [user, parent] of [
    [f.author, root],
    [f.other, reply],
  ]) {
    const key = randomUUID();
    const result = await send(user, "/foro/comentarios", {
      body: "Respuesta propia prohibida",
      parent: parent.id,
      request_key: key,
    }).expect(403);
    expect(result.text).toContain("No puedes responder a tus propios mensajes");
    expect(
      (
        await f.pool.query(
          "SELECT id FROM wall_messages WHERE request_key=$1",
          [key],
        )
      ).rows,
    ).toHaveLength(0);
  }
  expect((await s.replies(f.author.id, root.id)).items).toHaveLength(1);
  expect(
    (await activity.notifications(f.author.id)).filter(
      (n) => n.forum_message_id === reply.id,
    ),
  ).toHaveLength(1);
  const answer = await create(f.author, "Gracias por la información", reply.id);
  expect(answer.root_id).toBe(root.id);
  await expect(
    create(f.author, "Otra respuesta propia", answer.id),
  ).rejects.toMatchObject({ status: 403 });
  await s.edit(f.author.id, answer.id, "Gracias, ya encontré recepción", 1);
  expect((await s.get(f.author.id, answer.id)).body).toBe(
    "Gracias, ya encontré recepción",
  );
});

test("FOR-06 votos propios/ajenos, únicos y retirables; contadores sin votantes", async () => {
  const m = await create();
  await Promise.all(
    Array.from({ length: 8 }, () => s.vote(f.author.id, m.id, 1, 1)),
  );
  let value = await s.get(g.author.id, m.id);
  expect(value.likes).toBe(1);
  expect(value.own_vote).toBe(0);
  expect(JSON.stringify(value)).not.toContain(f.author.email);
  await s.vote(f.author.id, m.id, -1, 1);
  await s.vote(f.other.id, m.id, 1, 1);
  value = await s.get(f.author.id, m.id);
  expect([value.likes, value.dislikes, value.own_vote]).toEqual([1, 1, -1]);
  await s.vote(f.author.id, m.id, 0, 1);
  expect((await s.get(f.author.id, m.id)).dislikes).toBe(0);
  await send(g.author, "/foro/" + m.id + "/valorar", {
    revision: "1",
    value: "2",
  }).expect(422);
  expect(
    (await activity.notifications(f.author.id)).some(
      (n) => n.forum_message_id === m.id,
    ),
  ).toBe(false);
});
test("FOR-07 edición propia: misma versión conserva votos, cambio los reinicia y rechaza votos obsoletos", async () => {
  const m = await create();
  await s.vote(f.other.id, m.id, 1, 1);
  await expect(
    s.edit(f.other.id, m.id, "Texto ajeno", 1),
  ).rejects.toMatchObject({ status: 403 });
  await s.edit(f.author.id, m.id, "¿Dónde está recepción?", 1);
  expect((await s.get(f.author.id, m.id)).likes).toBe(1);
  await Promise.allSettled([
    s.edit(f.author.id, m.id, "¿Está abierta recepción?", 1),
    s.vote(g.author.id, m.id, 1, 1),
  ]);
  const v = await s.get(f.author.id, m.id);
  expect(v.likes).toBe(0);
  expect(v.revision).toBe(2);
  expect(v.edited_at).not.toBeNull();
  await expect(s.vote(f.other.id, m.id, 1, 1)).rejects.toMatchObject({
    status: 409,
  });
  await expect(
    s.edit(f.author.id, m.id, "Texto antiguo", 1),
  ).rejects.toMatchObject({ status: 409 });
});
test("FOR-08 borrado de raíz y respuesta conserva hilo y oculta identidad y texto", async () => {
  const m = await create(),
    reply = await create(f.other, "Respuesta que se elimina", m.id);
  const nested = await create(g.author, "Respuesta conservada", reply.id);
  await s.vote(f.author.id, reply.id, 1, 1);
  await expect(s.remove(g.author.id, reply.id, 1)).rejects.toMatchObject({
    status: 403,
  });
  await s.remove(f.other.id, reply.id, 1);
  await s.remove(f.author.id, m.id, 1);
  const deleted = await s.get(g.author.id, reply.id);
  expect(deleted.body).toBeNull();
  expect(deleted.username).toBeNull();
  expect(deleted.likes).toBe(0);
  await expect(
    create(g.author, "Nueva respuesta", reply.id),
  ).rejects.toMatchObject({ status: 409 });
  await expect(s.vote(f.author.id, reply.id, 1, 1)).rejects.toMatchObject({
    status: 409,
  });
  await expect(
    s.edit(f.other.id, reply.id, "Revivir", 1),
  ).rejects.toMatchObject({ status: 409 });
  const continued = await create(f.other, "Seguimos aquí", nested.id);
  expect(continued.root_id).toBe(m.id);
  const html = await g.author.agent.get("/foro/hilo/" + m.id).expect(200);
  expect(html.text).toContain("Comentario eliminado");
  expect(html.text).not.toContain("Respuesta que se elimina");
  const messages = await s.replies(g.author.id, m.id);
  expect(
    messages.items.find((x) => x.id === nested.id).reply_username,
  ).toBeNull();
  const notice = (await activity.notifications(f.author.id)).find(
    (n) => n.forum_message_id === reply.id,
  );
  expect(notice.title).toBe("Esta respuesta ha sido eliminada");
});
test("FOR-04 cursores de 20, inserción entre páginas y destino de aviso posterior a la primera página", async () => {
  const m = await create(),
    ids = [];
  for (let i = 0; i < 45; i++)
    ids.push((await create(f.other, "Respuesta " + i, m.id)).id);
  let page = await s.replies(f.author.id, m.id);
  expect(page.items).toHaveLength(20);
  const second = await s.replies(f.author.id, m.id, page.next);
  const third = await s.replies(f.author.id, m.id, second.next);
  expect(
    [...page.items, ...second.items, ...third.items].map((x) => x.id),
  ).toEqual(ids);
  const focus = await s.replies(f.author.id, m.id, null, ids[42]);
  expect(focus.items.some((x) => x.id === ids[42])).toBe(true);
  for (let i = 0; i < 22; i++) await create(f.author, "Comentario " + i);
  page = await s.list(f.author.id);
  expect(page.items).toHaveLength(20);
  await create(f.author, "Comentario posterior");
  const older = await s.list(f.author.id, page.next);
  expect(older.items.every((x) => BigInt(x.id) < BigInt(page.next))).toBe(true);
  await f.author.agent.get("/foro/comentarios?before=0").expect(400);
  await f.author.agent
    .get("/foro/hilo/" + m.id + "/respuestas?after=no")
    .expect(400);
});
test("FOR-11 un error al notificar revierte también la respuesta", async () => {
  const m = await create(),
    client = await f.pool.connect();
  const fake = {
    connect: async () => ({
      query: async (...args) => {
        if (args[0].startsWith("INSERT INTO notifications"))
          throw new Error("Fallo simulado");
        return client.query(...args);
      },
      release: () => {},
    }),
  };
  try {
    await expect(
      createForumService(fake).create(
        f.other.id,
        "No se guardará",
        m.id,
        randomUUID(),
      ),
    ).rejects.toThrow("Fallo simulado");
    expect((await s.replies(f.author.id, m.id)).items).toHaveLength(0);
  } finally {
    client.release();
  }
});

test("FOR-11 borrar, responder y votar simultáneamente no reactivan el mensaje", async () => {
  const m = await create();
  const results = await Promise.allSettled([
    s.remove(f.author.id, m.id, 1),
    s.vote(f.other.id, m.id, 1, 1),
    create(f.other, "Respuesta concurrente", m.id),
  ]);
  expect(results[0].status).toBe("fulfilled");
  const deleted = await s.get(f.author.id, m.id);
  expect(deleted.deleted_at).not.toBeNull();
  expect(deleted.likes).toBe(0);
  const replies = await s.replies(f.author.id, m.id);
  expect(replies.items).toHaveLength(results[2].status === "fulfilled" ? 1 : 0);
  for (const result of results.slice(1))
    if (result.status === "rejected") expect(result.reason.status).toBe(409);
});

test("FOR-01 permisos efectivos por HTTP con CSRF válido y sin sesión", async () => {
  const m = await create();
  for (const action of ["editar", "eliminar", "valorar"]) {
    const payload = {
      body: "Cambio no autorizado",
      revision: "1",
      value: "1",
      _csrf: f.other.csrf,
    };
    await request(f.app)
      .post("/foro/" + m.id + "/" + action)
      .type("form")
      .send(payload)
      .expect(401);
    await f.other.agent
      .post("/foro/" + m.id + "/" + action)
      .type("form")
      .send({ ...payload, _csrf: "bad" })
      .expect(403);
    if (action !== "valorar")
      await send(f.other, "/foro/" + m.id + "/" + action, payload).expect(403);
  }
  expect((await s.get(f.author.id, m.id)).body).toBe("¿Dónde está recepción?");
});

test("FOR-11 reutilizar un formulario con contenido distinto informa del conflicto", async () => {
  const key = randomUUID(),
    m = await create(f.author, "Primer comentario", null, key);
  await expect(
    create(f.author, "Segundo comentario", null, key),
  ).rejects.toMatchObject({ status: 409 });
  expect((await s.get(f.author.id, m.id)).body).toBe("Primer comentario");
});
