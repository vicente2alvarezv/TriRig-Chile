// Screenshots of "Tu lista" with two products (WhatsApp button) and the home quote section, phone and desktop.
// Usage: node scripts/check-list.mjs <baseUrl> <outDir>
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3300";
const out = process.argv[3] ?? "screenshots/lista";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
for (const [name, opts] of [["1440", { viewport: { width: 1440, height: 900 } }], ["390", devices["iPhone 13"]]]) {
  const ctx = await browser.newContext(opts);
  await ctx.addInitScript(() =>
    localStorage.setItem(
      "tririg-cl.lista.v1",
      JSON.stringify([
        { slug: "beta-system", option: "Saddle Clamp", qty: 1 },
        { slug: "high-side-evo-arm-cups", option: null, qty: 2 },
      ]),
    ),
  );
  const page = await ctx.newPage();
  await page.goto(base + "/tienda");
  await page.waitForTimeout(800);
  await page.getByRole("button", { name: /Abrir tu lista/ }).first().click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(out, `${name}-panel.png`) });
  console.log(name, await page.getByRole("link", { name: "Enviar cotización por WhatsApp" }).getAttribute("href"));
  await page.keyboard.press("Escape");
  await page.goto(base + "/");
  await page.waitForTimeout(2800);
  const s = page.locator("section[aria-labelledby='cotiza']");
  await s.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await s.screenshot({ path: join(out, `${name}-cotiza.png`) });
  await ctx.close();
}
await browser.close();
