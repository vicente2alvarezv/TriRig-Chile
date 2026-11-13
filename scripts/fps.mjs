// Estimates a clip's frame rate by counting presented frames over ~2 s of playback.
// Usage: node scripts/fps.mjs <url> [<url> ...]
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.setContent("<body></body>");
for (const url of process.argv.slice(2)) {
  const fps = await page.evaluate(async (src) => {
    const v = document.createElement("video");
    v.muted = true;
    v.src = src;
    document.body.replaceChildren(v);
    await v.play();
    return await new Promise((resolve) => {
      let first = null;
      let frames = 0;
      const tick = (_now, meta) => {
        if (first === null) first = meta;
        frames = meta.presentedFrames - first.presentedFrames;
        const span = meta.mediaTime - first.mediaTime;
        if (span >= 2) return resolve(Math.round(frames / span));
        v.requestVideoFrameCallback(tick);
      };
      v.requestVideoFrameCallback(tick);
      setTimeout(() => resolve(-1), 15000);
    });
  }, url);
  console.log(fps, url);
}
await browser.close();
