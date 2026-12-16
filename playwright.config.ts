import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3000";
export default defineConfig({
  testDir: "./tests/e2e", workers: 1, retries: 0,
  reporter: "dot",
  use: { baseURL, trace: "off", screenshot: "off", video: "off" },
  webServer: [
    { command: "next start --hostname 127.0.0.1 --port 3000", url: baseURL + "/sign-in", reuseExistingServer: false },
    { command: "next start --hostname 127.0.0.1 --port 3001", url: "http://127.0.0.1:3001/sign-in", reuseExistingServer: false,
      env: { APP_ORIGIN: "http://127.0.0.1:3001", SUPABASE_URL: "http://127.0.0.1:54499", S360_TEST_SINGLE_ATTEMPT: "1" } },
  ],
});
