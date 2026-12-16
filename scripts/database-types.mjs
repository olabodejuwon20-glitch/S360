import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { cliEnv, root } from "./local-stack.mjs";
const folder = new URL("src/types/", root);
const file = new URL("database.generated.ts", folder);
let types;
try {
  types = execFileSync("supabase", ["gen","types","typescript","--local","--schema","s360_api","--agent","no"], {
    cwd: root, env: cliEnv, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 120000,
  }).replaceAll("\r\n","\n");
} catch { throw new Error("Database type generation requires the running local stack."); }
if (!types.includes("export type Database") || !types.includes("s360_api")) throw new Error("Unexpected type generation output.");
if (process.argv.includes("--check")) {
  if (readFileSync(file, "utf8").replaceAll("\r\n", "\n") !== types) throw new Error("Generated database types differ.");
} else {
  mkdirSync(folder, { recursive: true });
  writeFileSync(file, types);
}
