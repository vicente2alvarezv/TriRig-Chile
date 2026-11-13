// Renders the zone photo at its native 2000×1500 with a labelled coordinate grid, and saves crops,
// so part outlines can be traced in photo coordinates. Optionally overlays traced paths from lib/zones-shapes.
// Usage: node scripts/trace-grid.mjs <outDir> [shapes.json]
import { chromium } from "@playwright/test";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "screenshots/trace";
const shapes = process.argv[3] ? JSON.parse(readFileSync(process.argv[3], "utf8")) : {};
mkdirSync(out, { recursive: true });
const SRC = "https://cdn.shopify.com/s/files/1/0561/0848/2729/files/08-beta-system-riding.jpg";

const lines = [];
for (let x = 0; x <= 2000; x += 25) lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="1500" stroke="${x % 100 ? "rgba(255,0,255,.25)" : "rgba(255,0,255,.8)"}" stroke-width="${x % 100 ? 1 : 2}"/>`);
for (let y = 0; y <= 1500; y += 25) lines.push(`<line x1="0" y1="${y}" x2="2000" y2="${y}" stroke="${y % 100 ? "rgba(255,0,255,.25)" : "rgba(255,0,255,.8)"}" stroke-width="${y % 100 ? 1 : 2}"/>`);
const labels = [];
for (let x = 0; x < 2000; x += 100) for (let y = 0; y < 1500; y += 100) labels.push(`<text x="${x + 3}" y="${y + 14}" font-size="13" fill="#ff0" stroke="#000" stroke-width="3" paint-order="stroke">${x},${y}</text>`);
const paths = Object.values(shapes).map((d) => `<path d="${d}" fill="rgba(0,255,0,.25)" stroke="#0f0" stroke-width="3"/>`);

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 2000, height: 1500 } });
await page.setContent(`<body style="margin:0"><div style="position:relative;width:2000px;height:1500px">
<img src="${SRC}" style="width:2000px;height:1500px;display:block">
<svg viewBox="0 0 2000 1500" style="position:absolute;inset:0">${lines.join("")}${paths.join("")}${labels.join("")}</svg></div></body>`);
await page.waitForFunction(() => document.images[0].complete && document.images[0].naturalWidth > 0);
const crops = {
  full: [0, 0, 2000, 1500],
  trasera: [350, 200, 700, 520],
  cockpit: [1050, 250, 900, 650],
  frenos: [1050, 750, 800, 650],
};
for (const [name, [x, y, w, h]] of Object.entries(crops)) {
  await page.screenshot({ path: join(out, `${name}.png`), clip: { x, y, width: w, height: h } });
}
await browser.close();
console.log("ok");
