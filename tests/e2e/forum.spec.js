import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { browserPerson, cleanupBrowser } from "../helpers/found-browser.js";
import { forumSession as login } from "../helpers/forum-browser.js";
import { cleanupForum } from "../helpers/forum-fixtures.js";
import { createForumService } from "../../src/forum/service.js";
let a, b, s, roots;
test.beforeEach(async () => {
  a = await browserPerson();
  b = await browserPerson();
  s = createForumService(a.pool);
  roots = [];
});
test.afterEach(async () => {
  if (a) await cleanupForum(a.pool, roots);
  await cleanupBrowser(a);
  await cleanupBrowser(b);
});
async function seed(
  text = "¿Dónde se entregan los objetos del gimnasio?",
  parent = null,
  user = a,
) {
  const m = await s.create(user.id, text, parent, randomUUID());
  if (!parent) roots.push(m.id);
  return m;
}
test("FOR recorrido completo de comentarios, respuestas, votos, edición, borrado y aviso", async ({
  page,
  browser,
}) => {
  await login(page, a);
  await page.getByRole("link", { name: "Foro", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Foro de la comunidad" }),
  ).toBeVisible();
  await expect(page.locator('input[type="file"]')).toHaveCount(0);
  await page
    .getByLabel("Escribe tu comentario o duda")
    .fill("¿Dónde está recepción?");
  await page.getByRole("button", { name: "Publicar comentario" }).click();
  await expect(page).toHaveURL(/\/foro\/hilo\/\d+/);
  const root = page.url().match(/hilo\/(\d+)/)[1];
  roots.push(root);
  await expect(
    page
      .locator("#mensaje-" + root + " > details > summary")
      .filter({ hasText: /^Responder$/ }),
  ).toHaveCount(0);
  await expect(
    page
      .locator("#mensaje-" + root + " > details > summary")
      .filter({ hasText: /^Editar comentario$/ }),
  ).toBeVisible();
  const other = await browser.newContext({
      baseURL: new URL(page.url()).origin,
    }),
    p = await other.newPage();
  try {
    await login(p, b);
    await p.goto("/foro/hilo/" + root);
    const comment = p.locator("#mensaje-" + root);
    await comment
      .getByRole("button", { name: "Me ha servido", exact: true })
      .click();
    await expect(
      comment.getByRole("button", { name: "Me ha servido", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await comment
      .locator("summary")
      .filter({ hasText: /^Responder$/ })
      .click();
    await comment
      .getByLabel("Tu respuesta")
      .fill("Se entregan en la recepción del edificio.");
    await comment.getByRole("button", { name: "Enviar respuesta" }).click();
    const response = p
      .locator(".forum-reply")
      .filter({ hasText: "Se entregan en" });
    await expect(response).toBeVisible();
    await expect(
      response.locator("summary").filter({ hasText: /^Responder$/ }),
    ).toHaveCount(0);
    await expect(
      response.locator("summary").filter({ hasText: /^Editar comentario$/ }),
    ).toBeVisible();
    const responseId = await response.getAttribute("data-message");
    await page.goto("/avisos");
    await expect(
      page.getByText(b.username + " ha respondido a tu mensaje en el foro"),
    ).toBeVisible();
    await page.getByRole("button", { name: "Marcar como leído" }).click();
    await page.getByRole("link", { name: "Ver respuesta" }).click();
    await expect(page.locator("#mensaje-" + responseId)).toBeVisible();
    const own = page.locator("#mensaje-" + root);
    await own
      .locator(":scope > details > summary")
      .filter({ hasText: "Editar comentario" })
      .click();
    await own
      .getByLabel("Texto del comentario", { exact: true })
      .fill("¿Cuál es el horario de recepción?");
    await own.getByRole("button", { name: "Guardar cambios" }).click();
    await expect(
      page.locator("#mensaje-" + root + " > .forum-message-header"),
    ).toContainText("Editado");
    await expect(
      page.locator(
        "#mensaje-" + root + " > .forum-actions [data-value='1'] span",
      ),
    ).toHaveText("0");
    await page
      .locator("#mensaje-" + root + " > .forum-delete > summary")
      .click();
    await page
      .locator("#mensaje-" + root + " > .forum-delete")
      .getByRole("button", { name: "Confirmar eliminación" })
      .click();
    await expect(page.locator("#mensaje-" + root + " > header")).toContainText(
      "Comentario eliminado",
    );
    await expect(page.locator("#mensaje-" + responseId)).toContainText(
      "Se entregan en",
    );
  } finally {
    await other.close();
  }
});
test("FOR móvil: respuestas a respuestas en un nivel y paginación de 20", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const root = await seed();
  const ids = [];
  for (let i = 0; i < 25; i++)
    ids.push((await seed("Orientación " + i, root.id, b)).id);
  const nested = await seed("Aclaración de la orientación", ids[0]);
  await login(page, a);
  await page.goto("/foro");
  await page.getByRole("button", { name: "Ver respuestas (26)" }).click();
  const panel = page.locator("#respuestas-" + root.id);
  await expect(panel.locator(".forum-reply")).toHaveCount(20);
  await panel.getByRole("button", { name: "Cargar más respuestas" }).click();
  await expect(panel.locator(".forum-reply")).toHaveCount(26);
  await expect(panel.locator("#mensaje-" + nested.id)).toContainText(
    "En respuesta a @" + b.username,
  );
  await expect(
    panel
      .locator("#mensaje-" + nested.id + " > details > summary")
      .filter({ hasText: /^Responder$/ }),
  ).toHaveCount(0);
  await expect(
    panel
      .locator("#mensaje-" + ids[0] + " > details > summary")
      .filter({ hasText: /^Responder$/ }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "test-results/forum-mobile.png",
    fullPage: true,
  });
});
test("FOR novedades y carga adicional conservan el borrador", async ({
  page,
}) => {
  for (let i = 0; i < 22; i++) await seed("Comentario inicial " + i);
  await login(page, a);
  await page.clock.install();
  await page.goto("/foro");
  const textarea = page.getByLabel("Escribe tu comentario o duda");
  await textarea.fill("Mi duda todavía sin enviar");
  await page.getByRole("button", { name: "Cargar más", exact: true }).click();
  await expect(page.locator("[data-comments] > article")).toHaveCount(22);
  await expect(textarea).toHaveValue("Mi duda todavía sin enviar");
  const fresh = await seed("Información nueva de recepción", null, b);
  await page.clock.runFor(16000);
  await expect(
    page.getByRole("button", { name: "Hay nuevos comentarios" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Hay nuevos comentarios" }).click();
  await expect(page.locator("#mensaje-" + fresh.id)).toBeVisible();
  await expect(textarea).toHaveValue("Mi duda todavía sin enviar");
  await expect(page.locator("[data-comments] > article")).toHaveCount(23);
  await page.screenshot({
    path: "test-results/forum-desktop.png",
    fullPage: true,
  });
});
test("FOR aviso a respuesta fuera de primera página y bloqueo anónimo", async ({
  page,
}) => {
  const root = await seed();
  let reply;
  for (let i = 0; i < 43; i++) reply = await seed("Respuesta " + i, root.id, b);
  const response = await page.goto("/foro");
  expect(response.status()).toBe(401);
  await login(page, a);
  await page.goto("/avisos");
  await page.getByRole("link", { name: "Ver respuesta" }).first().click();
  await expect(page.locator("#mensaje-" + reply.id)).toBeVisible();
  await expect(page.locator("#mensaje-" + reply.id)).toHaveClass(
    /forum-highlight/,
  );
  await expect(
    page.getByRole("link", { name: "Ver primeras respuestas" }),
  ).toBeVisible();
});
