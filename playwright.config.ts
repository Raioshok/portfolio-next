import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  webServer: { command: "npm run dev -- --hostname localhost --port 3001", url: "http://localhost:3001", reuseExistingServer: true },
  use: { baseURL: "http://localhost:3001" },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }, { name: "mobile", use: { ...devices["Pixel 7"] } }]
});
