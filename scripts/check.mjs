import { spawnSync } from "node:child_process";

if (!process.env.npm_execpath) throw new Error("Run the local checks with pnpm run ci.");
const checks = ["test:foundation","test:secrets","audit:dependencies","lint","typecheck","test:unit","build","test:integration","test:db","db:types:check","test:e2e"];
let failed = false;
for (const check of checks) {
  const result = spawnSync(process.execPath, [process.env.npm_execpath, "run", check], { stdio:"inherit", env:{ ...process.env, NEXT_TELEMETRY_DISABLED:"1", DO_NOT_TRACK:"1", SUPABASE_TELEMETRY_DISABLED:"true" } });
  if (result.status !== 0) failed = true;
  console.log(check + (result.status === 0 ? " passed" : " failed or blocked"));
}
process.exitCode = failed ? 1 : 0;
