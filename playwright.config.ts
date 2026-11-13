import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  use: { baseURL: "http://localhost:3300", channel: "chrome" },
  projects: [
    { name: "movil", use: { ...devices["iPhone 13"], channel: "chrome", browserName: "chromium" } },
    { name: "escritorio", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: { command: "node node_modules/next/dist/bin/next start -p 3300", url: "http://localhost:3300", reuseExistingServer: true },
});
