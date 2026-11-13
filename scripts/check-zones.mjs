// One screenshot per zone of the home "Cinco zonas" photo, phone and desktop, after the outline has drawn.
// Usage: node scripts/check-zones.mjs <baseUrl> <outDir>
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3300";
const out = process.argv[3] ?? "screenshots/zones";
mkdirSync(out, { recursive: true });
const ZONES = ["Manubrio y potencia", "Apoyabrazos", "Hidratación delantera", "Hidratación trasera", "Frenos y cierres"];
const browser = await chromium.launch({ channel: "chrome" });
for (const [name, opts] of [["1440", { viewport: { width: 1440, height: 900 } }], ["390", devices["iPhone 13"]]]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(base + "/");
  await page.waitForTimeout(2800);
  const section = page.locator("section[aria-labelledby='zonas']");
  await section.scrollIntoViewIfNeeded();
  const photo = section.locator(".aspect-\\[4\\/3\\]").first();
  for (const [i, label] of ZONES.entries()) {
    await section.getByRole("button", { name: label }).click();
    await page.waitForTimeout(1600);
    await photo.screenshot({ path: join(out, `${name}-zona-${i + 1}.png`) });
  }
  await ctx.close();
}
await browser.close();
console.log("ok");
