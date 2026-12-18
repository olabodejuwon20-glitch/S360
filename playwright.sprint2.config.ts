import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/sprint2",
  workers: 1,
  retries: 0,
  reporter: "dot",
  timeout: 180_000,
  use: {
    baseURL: "http://127.0.0.1:3011",
    trace: "off",
    screenshot: "off",
    video: "off",
    launchOptions: { executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" },
  },
  webServer: {
    command: "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3011",
    url: "http://127.0.0.1:3011/sign-in",
    reuseExistingServer: true,
    env: { APP_ORIGIN: "http://127.0.0.1:3011", APP_ENV: "demo", ENABLE_DEMO_LOGIN: "true" },
  },
});
