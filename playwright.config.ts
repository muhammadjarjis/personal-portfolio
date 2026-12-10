import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  // Port 3100 so e2e never reuses the dev server on 3000 (which lacks the test env).
  use: { baseURL: "http://localhost:3100" },
  webServer: {
    command: "npm run build && npm start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    env: { NEXT_PUBLIC_CONTACT_EMAIL: "test@example.com" },
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
