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
  await page.goto(base + "/");
  await page.waitForTimeout(3500);
  for (const [i, label] of ["Apoyabrazos", "Hidratación trasera", "Nivel élite"].entries()) {
    await page.getByRole("group", { name: "Elegir escena" }).getByRole("button", { name: label }).click();
    await page.waitForTimeout(i === 2 ? 3000 : 1800);
    await page.screenshot({ path: join(out, `${name}-hero-${i + 1}.png`) });
  }
  for (const step of [2, 4]) {
    await page.evaluate((s) => {
      const a = document.querySelector(`[data-step="${s}"]`);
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
