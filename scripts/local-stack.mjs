import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { isPublicKey } from "../src/lib/local-target.ts";

export const root = new URL("../", import.meta.url);
export const localDir = new URL(".local/", root);
export const fixtureFile = new URL("fixtures.json", localDir);
export const fixtureEmails = ["adult.one@example.invalid", "adult.two@example.invalid"];
export const expectedUrl = "http://127.0.0.1:54321";
export const cliEnv = { ...process.env, DO_NOT_TRACK: "1", SUPABASE_TELEMETRY_DISABLED: "true" };

export function stackKeys() {
  const config = readFileSync(new URL("supabase/config.toml", root), "utf8");
  if (!/^project_id = "shepherd360"$/m.test(config)) throw new Error("Unexpected Supabase project.");
  let output;
  try {
    output = execFileSync("supabase", ["status", "-o", "env", "--agent", "no"], { cwd: root, env: cliEnv, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 20000 });
  } catch { throw new Error("Local Supabase is unavailable. Check the CLI, container engine and project stack."); }
  const fields = Object.fromEntries([...output.matchAll(/^([A-Z_]+)="([^"\r\n]*)"\s*$/gm)].map(m => [m[1],m[2]]));
  const key = fields.PUBLISHABLE_KEY || fields.ANON_KEY;
  if (fields.API_URL !== expectedUrl || !key || !isPublicKey(key)) throw new Error("Local Supabase origin or public key is invalid.");
  return { url: expectedUrl, key, adminKey: fields.SECRET_KEY || fields.SERVICE_ROLE_KEY };
}
