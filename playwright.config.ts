import { defineConfig, devices } from "@playwright/test";

/** E2E_BASE_URL=https://tririg-chile.vercel.app runs the same suite against the live site. */
const remote = process.env.E2E_BASE_URL;
const baseURL = remote ?? "http://localhost:3300";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  use: { baseURL, channel: "chrome" },
  projects: [
    { name: "movil", use: { ...devices["iPhone 13"], channel: "chrome", browserName: "chromium" } },
    { name: "escritorio", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: remote ? undefined : { command: "node node_modules/next/dist/bin/next start -p 3300", url: baseURL, reuseExistingServer: true },
});
