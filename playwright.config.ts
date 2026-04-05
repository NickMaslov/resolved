import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e/tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  globalSetup: "./e2e/global-setup.ts",

  use: {
    baseURL: "http://localhost:5179",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  webServer: [
    {
      // Backend with test database on port 3001
      command: "cd server && bun --env-file .env.test src/index.ts",
      url: "http://localhost:3001",
      reuseExistingServer: !process.env.CI,
    },
    {
      // Frontend on a dedicated test port to avoid conflicts with dev server
      command: "bun run --cwd client vite --port 5179",
      url: "http://localhost:5179",
      reuseExistingServer: !process.env.CI,
      env: { VITE_API_URL: "http://localhost:3001" },
    },
  ],
});
