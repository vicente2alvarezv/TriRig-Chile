// Visual check of the hero (one shot per film chapter) and the zones showcase, phone and desktop.
// Usage: node scripts/check-hero.mjs <baseUrl> <outDir>
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3300";
const out = process.argv[3] ?? "screenshots/check";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });

const waitFor = (page, from, to) =>
  page.waitForFunction(
    ([a, b]) => {
      const v = document.querySelector("section[aria-label='Destacado'] video");
      return v && !v.paused && v.currentTime > a && v.currentTime < b;
    },
    [from, to],
    { timeout: 30000, polling: 50 },
  );

for (const [name, opts] of [["1440", { viewport: { width: 1440, height: 900 } }], ["390", devices["iPhone 13"]]]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(base + "/");
  await page.waitForTimeout(3000); // splash
  await waitFor(page, 1.6, 2.4);
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(out, `${name}-hero-1.png`) });
  await waitFor(page, 5.0, 5.6);
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(out, `${name}-hero-2.png`) });

  await page.evaluate(() => document.getElementById("zonas").closest("section").scrollIntoView({ block: "start" }));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: join(out, `${name}-zonas-a.png`) });
  await page.waitForTimeout(6500);
  await page.screenshot({ path: join(out, `${name}-zonas-b.png`) });
  await ctx.close();
}
await browser.close();
console.log("ok");
