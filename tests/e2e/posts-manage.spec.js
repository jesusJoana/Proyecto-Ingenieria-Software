/** I05: edición versionada y retirada; reserva y devolución pertenecen a I07. */
import { test, expect } from "@playwright/test";
import sharp from "sharp";
import { forumSession } from "../helpers/forum-browser.js";
import {
  browserPerson,
  cleanupBrowser,
  login,
  fillFound,
} from "../helpers/found-browser.js";
let person;
test.beforeEach(async ({ page }) => {
  person = await browserPerson();
  await page.route("https://tile.openstreetmap.org/**", (r) => r.abort());
});
test.afterEach(async () => cleanupBrowser(person));
test("edita con foto privada, conserva versiones y retira sin borrar", async ({
  page,
  browser,
}) => {
  await login(page, person);
  await fillFound(page);
  await page
    .getByRole("button", { name: "Publicar hallazgo", exact: true })
    .click();
  await expect(page).toHaveURL(/\/publicaciones\/\d+$/);
  const url = new URL(page.url()).pathname;
  await page.getByRole("link", { name: "Editar hallazgo" }).click();
  await page.getByLabel("Tipo general del objeto").fill("Estuche");
  await page.getByLabel("Fotografía privada (opcional)").setInputFiles({
    name: "estuche.png",
    mimeType: "image/png",
    buffer: await sharp({
      create: { width: 60, height: 40, channels: 3, background: "#2f8a4c" },
    })
      .png()
      .toBuffer(),
  });
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByRole("heading", { name: /Estuche/ })).toBeVisible();
  const photo = page.getByAltText("Foto privada del hallazgo");
  await expect(photo).toBeVisible();
  const photoUrl = await photo.getAttribute("src");
  expect((await page.request.get(photoUrl)).status()).toBe(200);
  await page.getByRole("link", { name: "Editar hallazgo" }).click();
  await page.getByLabel("Quitar foto 1", { exact: true }).check();
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByAltText("Foto privada del hallazgo")).toHaveCount(0);
  await page.getByRole("link", { name: "Consultar versiones" }).click();
  await expect(
    page.getByRole("heading", { name: "Versión 1", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Versión 3", exact: true }),
  ).toBeVisible();
  await expect(page.getByAltText("Foto privada de la versión 2")).toBeVisible();
  await page.goto(url);
  await page.getByRole("link", { name: "Retirar hallazgo" }).click();
  await page
    .getByLabel("Motivo de la retirada")
    .fill("Depositado en la oficina central");
  await page.getByLabel("Confirmo la retirada del hallazgo").check();
  await page
    .getByRole("button", { name: "Retirar hallazgo", exact: true })
    .click();
  await expect(page).toHaveURL(/\/mis-publicaciones$/);
  await expect(
    page.locator("[data-found-card]").filter({ hasText: "Estuche" }),
  ).toContainText("Retirado");
  await page.goto(url);
  await expect(page.getByRole("link", { name: "Editar hallazgo" })).toHaveCount(
    0,
  );
  await expect(
    page.getByRole("link", { name: "Consultar versiones" }),
  ).toBeVisible();
  expect((await page.request.get(photoUrl)).status()).toBe(200);
  const visitor = await browser.newContext();
  try {
    const p = await visitor.newPage();
    expect((await p.goto(url)).status()).toBe(404);
    expect((await p.request.get(photoUrl, { maxRedirects: 0 })).status()).toBe(
      303,
    );
  } finally {
    await visitor.close();
  }
});


test("galería privada permite añadir fotos y quitar una miniatura antes y después de guardar", async ({page,browser}) => {
  await forumSession(page,person); await fillFound(page);
  const buffer=await sharp({create:{width:60,height:40,channels:3,background:"#2f8a4c"}}).png().toBuffer();
  const files=[1,2,3].map(i=>({name:`foto-${i}.png`,mimeType:"image/png",buffer}));
  const input=page.getByLabel("Fotografía privada (opcional)");
  await input.setInputFiles(files);
  await expect(page.locator('[data-new-photos] img')).toHaveCount(3);
  await page.getByRole('button',{name:'Quitar nueva foto 2',exact:true}).click();
  await expect(page.locator('[data-new-photos] img')).toHaveCount(2);
  await input.setInputFiles({name:'foto-extra.png',mimeType:'image/png',buffer});
  await expect(page.locator('[data-new-photos] img')).toHaveCount(3);
  await page.getByRole('button',{name:'Publicar hallazgo',exact:true}).click();
  await expect(page.getByAltText('Foto privada del hallazgo',{exact:true})).toHaveCount(3);
  const url=page.url();const source=await page.getByAltText('Foto privada del hallazgo',{exact:true}).nth(1).getAttribute('src');
  const guest=await browser.newContext();
  try { expect((await guest.request.get(source,{maxRedirects:0})).status()).toBe(303); }
  finally { await guest.close(); }
  await page.getByRole('link',{name:'Editar hallazgo',exact:true}).click();
  await page.getByLabel('Quitar foto 2',{exact:true}).check();
  await expect(page.locator('[data-photo-status]')).toContainText('2 de 5');
  await page.getByRole('button',{name:'Guardar cambios'}).click();
  await expect(page.getByAltText('Foto privada del hallazgo',{exact:true})).toHaveCount(2);
  expect((await page.request.get(source)).status()).toBe(200);
  await page.getByRole('link',{name:'Consultar versiones'}).click();
  await expect(page.getByAltText('Foto privada de la versión 1',{exact:true})).toHaveCount(3);
  await page.goto(url+'/editar');await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:'test-results/ui/photo-gallery-mobile.png',fullPage:true});
});
