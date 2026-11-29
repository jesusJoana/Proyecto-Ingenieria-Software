import { test, expect } from "@playwright/test";
import { browserPerson, cleanupBrowser } from "../helpers/found-browser.js";
import { forumSession as login } from "../helpers/forum-browser.js";
import { validFound } from "../helpers/found-fixtures.js";
import { validClaim } from "../helpers/claim-fixtures.js";
import { postSchema } from "../../src/posts/validation.js";
import { claimSchema } from "../../src/claims/validation.js";
import { createPostsService } from "../../src/posts/service.js";
import { createClaimsService } from "../../src/claims/service.js";

test("pantallas compartidas legibles y sin desbordamiento en escritorio y móvil", async ({
  page,
  browser,
}) => {
  test.setTimeout(120000);
  const author = await browserPerson();
  const claimant = await browserPerson();
  const anonymous = await browser.newContext();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("https://tile.openstreetmap.org/**", (route) =>
    route.abort(),
  );
  try {
    const post = await createPostsService(author.pool).create(
      author.id,
      postSchema.parse(validFound()),
    );
    const claim = await createClaimsService(author.pool).create(
      post.id,
      claimant.id,
      claimSchema.parse(validClaim()),
    );
    await login(page, author);
    const routes = [
      ["inicio", "/"],
      ["publicaciones", "/publicaciones"],
      ["actividad", "/actividad"],
      ["zonas", "/objetos-por-zonas"],
      ["detalle", "/publicaciones/" + post.id],
      ["publicar", "/publicaciones/nueva"],
      ["editar", "/publicaciones/" + post.id + "/editar"],
      ["retirar", "/publicaciones/" + post.id + "/retirar"],
      ["versiones", "/publicaciones/" + post.id + "/historial"],
      ["reclamaciones", "/reclamaciones"],
      ["conversacion", "/reclamaciones/" + claim.id],
      ["avisos", "/avisos"],
      ["foro", "/foro"],
      ["amigos", "/amigos"],
      ["perfil", "/perfil"],
      ["editar-perfil", "/perfil/editar"],
      ["seguridad", "/cambiar-contrasena"],
    ];
    async function inspect(target, name, url, width) {
      await target.setViewportSize({ width, height: 960 });
      const response = await target.goto(url);
      expect(response.status(), name).toBe(200);
      await expect(target.locator("h1").first()).toBeVisible();
      expect(
        await target.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        name + " " + width,
      ).toBe(true);
      if (name === "conversacion") {
        await expect(target.locator(".case-participants dd")).toHaveCount(2);
        await expect(target.locator(".case-facts > div")).toHaveCount(4);
        await expect(target.getByRole("heading", { name: "Información aportada por el reclamante" })).toBeVisible();
        await expect(target.getByRole("button", { name: "Aceptar reclamación y reservar" })).toBeVisible();
        const information = await target.locator(".case-workspace > section").boundingBox();
        const actions = await target.locator("[data-claim-actions]").boundingBox();
        if (width === 390) expect(information.y + information.height).toBeLessThanOrEqual(actions.y + 1);
      }
      await target.screenshot({
        path: "test-results/ui/review-" + name + "-" + width + ".png",
        fullPage: true,
      });
    }
    for (const width of [1440, 390])
      for (const [name, url] of routes) {
        await inspect(page, name, url, width);
        if (name === "inicio") {
          const img = await page.locator(".welcome-campus").boundingBox();
          const hero = await page.locator(".welcome-hero").boundingBox();
          expect(img.x + img.width).toBeLessThanOrEqual(
            hero.x + hero.width + 1,
          );
        }
      }
    const guest = await anonymous.newPage();
    await guest.route("https://tile.openstreetmap.org/**", (route) =>
      route.abort(),
    );
    const origin = new URL(page.url()).origin;
    for (const width of [1440, 390])
      for (const [name, url] of [
        ["inicio-publico", "/"],
        ["acceso", "/iniciar-sesion"],
        ["registro", "/registro"],
        ["recuperar", "/recuperar-contrasena"],
      ])
        await inspect(guest, name, origin + url, width);
    await login(page, claimant);
    const unclaimed = await createPostsService(author.pool).create(
      author.id,
      postSchema.parse(validFound()),
    );
    for (const width of [1440, 390])
      await inspect(
        page,
        "reclamar",
        "/publicaciones/" + unclaimed.id + "/reclamar",
        width,
      );
    // Los filtros visibles deben describir la búsqueda enviada y poder limpiarse.
    await page.goto("/publicaciones");
    await page.getByLabel("Buscar objetos", { exact: true }).fill("objeto-sin-coincidencias-claridad");
    await page.getByRole("button", { name: "Buscar", exact: true }).click();
    await expect(page.getByLabel("Filtros aplicados")).toContainText("objeto-sin-coincidencias-claridad");
    await expect(page.getByRole("heading", { name: "Resultados de la búsqueda" })).toBeVisible();
    await expect(page.getByLabel("Buscar objetos", { exact: true })).toHaveValue("objeto-sin-coincidencias-claridad");
    await page.getByRole("link", { name: "Limpiar filtros" }).click();
    await expect(page.getByLabel("Buscar objetos", { exact: true })).toHaveValue("");
    await expect(page.getByLabel("Filtros aplicados")).toHaveCount(0);
    expect(errors).toEqual([]);
  } finally {
    await anonymous.close();
    await cleanupBrowser(author);
    await cleanupBrowser(claimant);
  }
});
