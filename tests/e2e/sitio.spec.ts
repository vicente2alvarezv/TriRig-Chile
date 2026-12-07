import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/tienda", "/tienda?tipo=apoyabrazos", "/tienda?tipo=hidratacion-delantera", "/arma-tu-bici?zona=trasera","/producto/beta-system", "/producto/alpha-prime", "/arma-tu-bici", "/no-existe"];

test.describe("sin desplazamiento lateral", () => {
  for (const width of [320, 375, 390, 430, 768, 1024, 1440]) {
    test(`a ${width} px ninguna página se mueve hacia el lado`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const wide: string[] = [];
      for (const path of ROUTES) {
        await page.goto(path);
        await page.waitForLoadState("domcontentloaded");
        const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
        if (scroll > client) wide.push(`${path} (${scroll}px)`);
      }
      expect(wide).toEqual([]);
    });
  }
});

test.describe("accesibilidad", () => {
  for (const path of ["/", "/tienda", "/producto/beta-system", "/arma-tu-bici"]) {
    test(`${path} sin problemas graves`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      // The hero videos stream continuously, so "networkidle" never arrives on the home page.
      await page.waitForLoadState("load");
      await page.waitForTimeout(500);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }
});

test("agregar a la lista con versión y verla en el panel", async ({ page }) => {
  await page.goto("/producto/beta-system");
  await page.getByText("Direct Mount", { exact: true }).click();
  await page.getByRole("button", { name: "Agregar a mi lista" }).click();
  await expect(page.getByText("Agregado: Direct Mount.")).toBeVisible();
  await page.getByRole("button", { name: "Ver lista" }).click();
  const panel = page.getByRole("dialog", { name: /Tu lista/ });
  await expect(panel).toBeVisible();
  await expect(panel.getByText("Beta System")).toBeVisible();
  await expect(panel.getByText("Direct Mount")).toBeVisible();
  // the WhatsApp button opens the owner's chat with the quote already written
  const wa = panel.getByRole("link", { name: "Enviar cotización por WhatsApp" });
  const href = new URL((await wa.getAttribute("href"))!);
  expect(href.origin + href.pathname).toBe("https://wa.me/56988186974");
  expect(href.searchParams.get("text")).toBe("Hola TriRig Chile, quiero cotizar:\n• 1 × Beta System (Direct Mount)");
  await expect(wa).toHaveAttribute("target", "_blank");
  // persists across reloads
  await page.reload();
  await page.getByRole("button", { name: /Abrir tu lista, 1 producto/ }).first().click();
  await expect(page.getByRole("dialog", { name: /Tu lista/ }).getByText("Beta System")).toBeVisible();
});

test("arma tu bici: tocar una zona muestra sus productos", async ({ page }) => {
  await page.goto("/arma-tu-bici");
  await expect(page.getByRole("heading", { name: "Hidratación delantera", level: 2 })).toBeVisible();
  await page.getByRole("button", { name: "Hidratación trasera" }).first().click();
  await expect(page.getByRole("heading", { name: "Hidratación trasera", level: 2 })).toBeVisible();
  await expect(page.getByRole("link", { name: /Beta System/ }).first()).toBeVisible();
});

test("nunca se muestra un precio en pesos inventado", async ({ page }) => {
  await page.goto("/tienda");
  await expect(page.getByText("Precio por confirmar").first()).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/\$\s?\d/);
});

test.describe("barra inferior tipo app", () => {
  const bar = (page: import("@playwright/test").Page) => page.getByRole("navigation", { name: "Accesos rápidos" });

  test("en el celular aparece y marca la sección", async ({ page, isMobile }) => {
    test.skip(!isMobile, "solo celular");
    await page.goto("/tienda");
    await expect(bar(page)).toBeVisible();
    await expect(bar(page).getByRole("link", { name: "Tienda" })).toHaveAttribute("aria-current", "page");
    await bar(page).getByRole("link", { name: "Arma tu bici" }).click();
    await expect(page).toHaveURL(/\/arma-tu-bici$/);
  });

  test("en el computador no aparece", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "solo escritorio");
    await page.goto("/");
    await expect(bar(page)).toBeHidden();
  });
});
