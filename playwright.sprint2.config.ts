import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3011";
export default defineConfig({
  testDir: "./tests/sprint2", workers: 1, retries: 0, reporter: "list", timeout: 240000,
  expect: { timeout: 30000 },
  use: { baseURL, trace: "off", screenshot: "off", video: "off",
    channel: process.platform === "win32" ? "chrome" : undefined },
  webServer: {
    command: "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3011",
    url: baseURL + "/sign-in", reuseExistingServer: false,
    env: { APP_ORIGIN: baseURL, APP_ENV: "demo", ENABLE_DEMO_LOGIN: "true" },
  },
});
