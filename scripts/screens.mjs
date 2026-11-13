// Delivery screenshots at phone (390 px) and desktop (1440 px) widths.
// Usage: node scripts/screens.mjs <baseUrl> <outDir>
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3300";
const out = process.argv[3] ?? "screenshots";
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });

async function shoot(ctxOpts, name, steps) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  for (const [file, fn] of steps) {
    await fn(page);
    await page.screenshot({ path: join(out, `${name}-${file}.png`) });
  }
  await ctx.close();
}

const scrollTo = (sel, block = "center") => (page) =>
  page.evaluate(([s, b]) => document.querySelector(s)?.scrollIntoView({ block: b }), [sel, block]).then(() => page.waitForTimeout(1200));

const desktop = { viewport: { width: 1440, height: 900 } };
await shoot(desktop, "1440", [
  ["1-portada", async (p) => { await p.goto(base + "/"); await p.waitForTimeout(3600); }],
  ["2-portada-ciclismo", async (p) => { await p.getByRole("button", { name: "Ciclismo" }).click(); await p.waitForTimeout(2200); }],
  ["3-beta", scrollTo("#lanzamiento")],
  ["4-zonas", scrollTo('[data-step="3"]')],
  ["5-arma-tu-bici", async (p) => { await p.goto(base + "/arma-tu-bici"); await p.waitForTimeout(1500); await p.evaluate(() => window.scrollTo(0, 220)); await p.waitForTimeout(600); }],
  ["6-producto", async (p) => { await p.goto(base + "/producto/beta-system"); await p.waitForTimeout(1500); }],
]);

const phone = { ...devices["iPhone 13"] };
await shoot(phone, "390", [
  ["0-carga", async (p) => { await p.goto(base + "/"); await p.waitForTimeout(1100); }],
  ["1-portada", async (p) => { await p.waitForTimeout(3000); }],
  ["2-zonas", async (p) => {
    await p.evaluate(() => { const a = document.querySelector('[data-step="2"]'); window.scrollTo(0, a.getBoundingClientRect().top + scrollY - 140); });
    await p.waitForTimeout(1400);
  }],
  ["3-arma-tu-bici", async (p) => { await p.goto(base + "/arma-tu-bici"); await p.waitForTimeout(1500); await p.evaluate(() => window.scrollTo(0, 150)); await p.waitForTimeout(500); }],
  ["4-producto", async (p) => { await p.goto(base + "/producto/hydra-carbon-aero-bottle"); await p.waitForTimeout(1500); }],
  ["5-lista", async (p) => {
    await p.getByRole("button", { name: "Agregar a mi lista" }).click();
    await p.getByRole("button", { name: "Ver lista" }).click();
    await p.waitForTimeout(800);
  }],
]);

await browser.close();
console.log("ok", out);
