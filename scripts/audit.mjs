// Full-page screenshots of every main page at phone and desktop widths, for a visual review.
// Usage: node scripts/audit.mjs <baseUrl> <outDir>
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3300";
const out = process.argv[3] ?? "screenshots/audit";
mkdirSync(out, { recursive: true });
const pages = [
  ["inicio", "/"],
  ["tienda", "/tienda"],
  ["producto", "/producto/beta-system"],
  ["arma", "/arma-tu-bici"],
];
const browser = await chromium.launch({ channel: "chrome" });
for (const [name, opts] of [
  ["1440", { viewport: { width: 1440, height: 900 } }],
  ["390", devices["iPhone 13"]],
]) {
  const ctx = await browser.newContext({ ...opts, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const [slug, path] of pages) {
    await page.goto(base + path);
    await page.waitForLoadState("load");
    // Scroll through so lazy images load, then back to top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: join(out, `${name}-${slug}.png`), fullPage: true });
  }
  await ctx.close();
}
await browser.close();
console.log("ok");
