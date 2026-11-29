import { randomBytes, createHmac } from "node:crypto";
import { readConfig } from "../../src/config.js";
import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_MS } from "../../src/session.js";
/** Fixture autenticada solo en la BD E2E. El login real se prueba en auth/account.
 * No cambia el limitador ni añade rutas de acceso a la aplicación.
 */
export async function forumSession(page, person) {
  const config = readConfig("e2e"),
    sid = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_MAX_AGE_MS);
  await person.pool.query(
    "INSERT INTO session(sid,sess,expire) VALUES($1,$2,$3)",
    [
      sid,
      {
        userId: String(person.id),
        cookie: {
          originalMaxAge: SESSION_MAX_AGE_MS,
          expires,
          httpOnly: true,
          path: "/",
          sameSite: "lax",
          secure: false,
        },
      },
      expires,
    ],
  );
  const signature = createHmac("sha256", config.SESSION_SECRET)
    .update(sid)
    .digest("base64")
    .replace(/=+$/, "");
  await page
    .context()
    .addCookies([
      {
        name: SESSION_COOKIE_NAME,
        value: encodeURIComponent("s:" + sid + "." + signature),
        url: `http://127.0.0.1:${config.PORT}`,
        httpOnly: true,
        sameSite: "Lax",
        expires: expires.getTime() / 1000,
      },
    ]);
  await page.goto("/");
}
