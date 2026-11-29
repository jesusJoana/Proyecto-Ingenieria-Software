import { test, expect } from "@playwright/test";
import { browserPerson, cleanupBrowser } from "../helpers/found-browser.js";
import { forumSession as login } from "../helpers/forum-browser.js";

test("Mi actividad agrupa publicaciones y reclamaciones; avisos permanece separado", async ({
  page,
}) => {
  const person = await browserPerson();
  try {
    await login(page, person);
    await page.goto("/actividad");
    await expect(page).toHaveURL(/\/mis-publicaciones$/);
    const sidebar = page.getByRole("navigation", {
      name: "Secciones de ReFind",
    });
    const tabs = page.getByRole("navigation", {
      name: "Mi actividad",
      exact: true,
    });
    await expect(
      sidebar.getByRole("link", { name: "Mi actividad", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      sidebar.getByRole("link", {
        name: /^Mis publicaciones$|^Mis reclamaciones$|^Mi historial$/,
      }),
    ).toHaveCount(0);
    await expect(tabs.getByRole("link")).toHaveCount(2);
    await expect(
      tabs.getByRole("link", { name: "Mis publicaciones" }),
    ).toHaveAttribute("aria-current", "page");
    await tabs.getByRole("link", { name: "Mis reclamaciones" }).click();
    await expect(page).toHaveURL(/\/reclamaciones$/);
    await expect(
      tabs.getByRole("link", { name: "Mis reclamaciones" }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      sidebar.getByRole("link", { name: "Mi actividad", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await page.setViewportSize({ width: 390, height: 844 });
    await tabs.getByRole("link", { name: "Mis publicaciones" }).click();
    await expect(
      page.getByRole("heading", { name: "Mis publicaciones", exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.goto("/avisos");
    await expect(
      page.getByRole("heading", { name: "Mis avisos", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Eliminar todos los leídos" }),
    ).toBeVisible();
    await expect(page.getByText("Mi historial", { exact: true })).toHaveCount(
      0,
    );
    await page.goto("/perfil");
    await expect(
      page.getByRole("link", { name: "Mi historial", exact: true }),
    ).toHaveCount(0);
  } finally {
    await cleanupBrowser(person);
  }
});
