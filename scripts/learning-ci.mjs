// Ephemeral CI runner only. Never provision the hosted church from this script.
import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { createClient } from "@supabase/supabase-js";
import { stackKeys, expectedUrl } from "./local-stack.mjs";

if (process.env.GITHUB_ACTIONS !== "true" || process.env.RUNNER_ENVIRONMENT !== "github-hosted")
  throw new Error("Requires a disposable GitHub-hosted runner");
const { url, key, adminKey } = stackKeys();
if (url !== expectedUrl || !adminKey) throw new Error("Local stack required");
const admin = createClient(url, adminKey, {
  auth: { persistSession: false, autoRefreshToken: false },
  global: { fetch: (url, init) => fetch(url, { ...init, redirect: "error" }) },
});
const { data: org, error } = await admin.from("s360_organizations")
  .insert({ name: "Test church", is_demo: true }).select("id").single();
if (error || !org) throw new Error("Church setup failed");
const env = { ...process.env, SUPABASE_URL: url, SUPABASE_PUBLIC_KEY: key, S360_LEARNING_E2E: "1" };
for (const role of ["teacher", "student", "parent"]) {
  const password = randomBytes(24).toString("base64url");
  const { data, error } = await admin.auth.admin.createUser({ email: role+"@example.com", password, email_confirm: true });
  if (error || !data.user) throw new Error("Temporary login setup failed");
  const grant = await admin.from("s360_memberships").insert({ organization_id: org.id, user_id: data.user.id, role });
  if (grant.error) throw new Error("Membership setup failed");
  env["S360_DEMO_"+role.toUpperCase()+"_PASSWORD"] = password;
}
const test = spawnSync(process.execPath, ["node_modules/@playwright/test/cli.js","test","--config","playwright.sprint2.config.ts"],
  { env, stdio: "inherit" });
process.exitCode = test.status ?? 1;
