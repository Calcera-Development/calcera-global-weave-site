import { defineConfig } from "@playwright/test";

/* End-to-end tests of the built site: `npm run test:e2e` builds it, serves dist and opens every page in Chrome.
   BASE_URL=https://www.calcera.global npx playwright test runs the same checks on the live site. */
const live = process.env.BASE_URL;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  timeout: 20_000,
  globalTimeout: 180_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { baseURL: live ?? "http://localhost:4180", channel: "chrome", reducedMotion: "reduce" } as object,
  webServer: live ? undefined : { command: "node node_modules/vite/bin/vite.js preview --port 4180 --strictPort", url: "http://localhost:4180", reuseExistingServer: false },
});
