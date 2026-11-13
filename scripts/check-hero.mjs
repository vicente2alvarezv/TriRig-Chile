// Quick visual check of each hero scene and the zones section.
// Usage: node scripts/check-hero.mjs <baseUrl> <outDir>
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3200";
const out = process.argv[3] ?? "screenshots/check";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });

for (const [name, opts] of [["1440", { viewport: { width: 1440, height: 900 } }], ["390", devices["iPhone 13"]]]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  // Let the carousel run on its own, as a visitor would see it (12 s + 7.2 s + 11 s).
  await page.goto(base + "/");
  const t0 = Date.now();
  for (const [i, at] of [8000, 15500, 25500].entries()) {
    await page.waitForTimeout(Math.max(0, at - (Date.now() - t0)));
    await page.screenshot({ path: join(out, `${name}-hero-${i + 1}.png`) });
  }
  for (const step of [2, 4]) {
    await page.evaluate((s) => {
      const a = document.querySelectorAll('section[aria-labelledby="anatomia-0"] article')[s - 1];
      a.scrollIntoView({ block: window.innerWidth < 768 ? "start" : "center" });
      if (window.innerWidth < 768) window.scrollBy(0, -80);
    }, step);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: join(out, `${name}-zona-${step}.png`) });
  }
  await ctx.close();
}
await browser.close();
console.log("ok");
