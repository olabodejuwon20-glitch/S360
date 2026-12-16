import { existsSync, linkSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { randomBytes, randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { fixtureEmails, fixtureFile, localDir, stackKeys } from "./local-stack.mjs";

const { url, adminKey } = stackKeys();
if (!adminKey) throw new Error("Local fixture administration key is unavailable.");
const admin = createClient(url, adminKey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  global: { fetch: (url, init) => fetch(url, { ...init, redirect: "error", signal: AbortSignal.timeout(8000) }) },
}).auth.admin;

async function list() {
  const { data, error } = await admin.listUsers({ page: 1, perPage: 3 });
  if (error || !data) throw new Error("Could not inspect local fixture accounts.");
  if (data.users.some(u => !fixtureEmails.includes(u.email) || u.app_metadata.fixture !== "s360-adult-v1")) throw new Error("This instance contains an unrelated identity. Fixture setup stopped.");
  return data.users;
}

const existingUsers = await list();
if (existingUsers.length && !existsSync(fixtureFile)) throw new Error("Existing fixture credentials are missing. Restore the matching local fixture file.");
mkdirSync(localDir, { recursive: true, mode: 0o700 });
const staging = new URL("fixtures-" + randomUUID() + ".tmp", localDir);
const generated = fixtureEmails.map(email => ({ email, password: randomBytes(30).toString("base64url") }));
writeFileSync(staging, JSON.stringify(generated), { flag: "wx", mode: 0o600 });
try { linkSync(staging, fixtureFile); }
catch (error) { if (error.code !== "EEXIST") throw error; }
finally { unlinkSync(staging); }
const fixtures = JSON.parse(readFileSync(fixtureFile, "utf8"));
if (!Array.isArray(fixtures) || fixtures.length !== 2 || !fixtureEmails.every((email, i) =>
  fixtures[i]?.email === email && /^[A-Za-z0-9_-]{40}$/.test(fixtures[i]?.password ?? ""))) throw new Error("Local fixture file is invalid.");
for (const fixture of fixtures) {
  if ((await list()).some(user => user.email === fixture.email)) continue;
  const { error } = await admin.createUser({ email: fixture.email, password: fixture.password, email_confirm: true, app_metadata: { fixture: "s360-adult-v1" } });
  if (error && !(await list()).some(user => user.email === fixture.email)) throw new Error("Local adult fixture creation failed.");
}
if ((await list()).length !== 2) throw new Error("Expected exactly two synthetic adult accounts.");
console.log("Two synthetic adult accounts are ready. Credentials are in .local/fixtures.json.");
