// Contact sheet of candidate clips: frames at 15/45/75 % of each video, to choose footage at full resolution.
// Usage: node scripts/contact-sheet.mjs <list.json> <out.png>   (list: [{ name, src }])
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";

const list = JSON.parse(readFileSync(process.argv[2], "utf8"));
const out = process.argv[3];
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1500, height: 400 } });
const points = (process.argv[4] ?? "0.15,0.45,0.75").split(",").map(Number);
const cells = list.flatMap((c) => points.map((p) => ({ ...c, p })));
await page.setContent(`<body style="margin:0;background:#111;font:14px sans-serif;color:#ff0">
<div style="display:grid;grid-template-columns:repeat(3,500px)">${cells
  .map((c, i) => `<figure style="margin:0;position:relative"><video id="v${i}" muted preload="auto" style="width:500px;height:281px;object-fit:cover;display:block" src="${c.src}"></video><span style="position:absolute;left:4px;top:4px;background:#000">${c.name} ${Math.round(c.p * 100)}%</span></figure>`)
  .join("")}</div></body>`);
await page.evaluate(async (ps) => {
  await Promise.all(
    ps.map(
      (p, i) =>
        new Promise((resolve) => {
          const v = document.getElementById("v" + i);
          const go = () => {
            v.currentTime = v.duration * p;
            v.addEventListener("seeked", resolve, { once: true });
          };
          if (v.readyState >= 1) go();
          else v.addEventListener("loadedmetadata", go, { once: true });
          v.addEventListener("error", resolve, { once: true });
          setTimeout(resolve, 25000);
        }),
    ),
  );
}, cells.map((c) => c.p));
const durations = await page.evaluate((n) => [...document.querySelectorAll("video")].filter((_, i) => i % n === 0).map((v) => Math.round(v.duration)), points.length);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(list.map((c, i) => `${c.name}: ${durations[i]}s`).join("\n"));
