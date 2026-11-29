import { beforeAll, afterAll, test, expect } from "vitest";
import { temporaryPostgres } from "../helpers/temporary-postgres.js";
import { applyMigrations } from "../../scripts/lib/database-reset.js";
let db, c, author, root, oldObject;
const oldPhoto="11111111-1111-4111-8111-111111111111";
beforeAll(async () => {
  db = await temporaryPostgres();
  c = await db.client();
  await applyMigrations(c, { count: 14 });
  author = (
    await c.query(
      "INSERT INTO users(first_name,last_name,email,password_hash,username) VALUES('FOR','Test','for@example.test','$argon2id$fixture','for-test') RETURNING id",
    )
  ).rows[0].id;
  root = (
    await c.query(
      "INSERT INTO wall_messages(author_id,body) VALUES($1,'Comentario anterior') RETURNING id",
      [author],
    )
  ).rows[0].id;
  await c.query("BEGIN");
  oldObject=(await c.query(`INSERT INTO found_objects(author_id,category,object_type,university,campus,general_area,found_from,found_until) VALUES($1,'other','Objeto','Universidad','Campus','Zona',CURRENT_DATE,CURRENT_DATE) RETURNING id`,[author])).rows[0].id;
  await c.query("INSERT INTO found_object_private(object_id,distinguishing_details,photo_key) VALUES($1,'Detalles privados',$2)",[oldObject,oldPhoto]);
  await c.query("COMMIT");
  expect(await applyMigrations(c)).toHaveLength(2);
}, 60000);
afterAll(async () => {
  await c?.end();
  await db?.close();
}, 30000);
test("015 conserva mensajes anteriores y no se aplica dos veces", async () => {
  expect(
    (
      await c.query(
        "SELECT body,root_id,revision FROM wall_messages WHERE id=$1",
        [root],
      )
    ).rows[0],
  ).toEqual({ body: "Comentario anterior", root_id: null, revision: 1 });
  expect(await applyMigrations(c)).toEqual([]);
});
test("integridad de hilos, votos y origen de avisos", async () => {
  const reply = (
    await c.query(
      "INSERT INTO wall_messages(author_id,body,root_id,reply_to_id) VALUES($1,'Respuesta',$2,$2) RETURNING id",
      [author, root],
    )
  ).rows[0].id;
  await expect(
    c.query(
      "INSERT INTO wall_messages(author_id,body,root_id,reply_to_id) VALUES($1,'Otra',$2,$2)",
      [author, reply],
    ),
  ).rejects.toMatchObject({ code: "23514" });
  await c.query("INSERT INTO forum_votes VALUES($1,$2,1)", [reply, author]);
  await expect(
    c.query("INSERT INTO forum_votes VALUES($1,$2,-1)", [reply, author]),
  ).rejects.toMatchObject({ code: "23505" });
  await expect(
    c.query("UPDATE forum_votes SET value=0 WHERE message_id=$1", [reply]),
  ).rejects.toMatchObject({ code: "23514" });
  await expect(
    c.query("INSERT INTO notifications(recipient_id) VALUES($1)", [author]),
  ).rejects.toMatchObject({ code: "23514" });
  await c.query(
    "INSERT INTO notifications(recipient_id,forum_message_id) VALUES($1,$2)",
    [author, reply],
  );
  await expect(
    c.query("INSERT INTO wall_messages(author_id,body) VALUES($1,$2)", [
      author,
      "a".repeat(2001),
    ]),
  ).rejects.toMatchObject({ code: "23514" });
  await c.query(
    "UPDATE wall_messages SET body=NULL,deleted_at=now() WHERE id=$1",
    [reply],
  );
  await expect(
    c.query(
      "INSERT INTO wall_messages(author_id,body,root_id,reply_to_id) VALUES($1,'Otra',$2,$3)",
      [author, root, reply],
    ),
  ).rejects.toMatchObject({ code: "23514" });
});

test("016 conserva la foto anterior y limita la galería a cinco imágenes", async () => {
  expect((await c.query("SELECT photo_key,photo_keys FROM found_object_private WHERE object_id=$1",[oldObject])).rows[0]).toEqual({photo_key:oldPhoto,photo_keys:[oldPhoto]});
  await expect(c.query("UPDATE found_object_private SET photo_keys=$2 WHERE object_id=$1",[oldObject,Array(6).fill(oldPhoto)])).rejects.toMatchObject({code:"23514"});
  expect(await applyMigrations(c)).toEqual([]);
});
