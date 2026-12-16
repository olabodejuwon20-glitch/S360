import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/preview",
  use: { baseURL: "http://127.0.0.1:3010", trace: "off", screenshot: "off", video: "off" },
  webServer: {
    command: "corepack pnpm exec next dev --hostname 127.0.0.1 --port 3010",
    url: "http://127.0.0.1:3010/preview/student",
    reuseExistingServer: false,
    timeout: 120_000,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
  },
});
