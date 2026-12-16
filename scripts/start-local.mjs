import { execFileSync } from "node:child_process";
import { cliEnv, root } from "./local-stack.mjs";

const network = "shepherd360-local";
function command(bin, args) {
  return execFileSync(bin, args, { cwd: root, env: cliEnv, encoding: "utf8", stdio: ["ignore","pipe","pipe"] }).trim();
}
try {
  const version = command("supabase", ["--version"]);
  if (version !== "2.119.0") throw new Error("Use Supabase CLI 2.119.0.");
  const networks = command("docker", ["network", "ls", "--format", "{{.Name}}"]).split(/\r?\n/);
  if (!networks.includes(network)) command("docker", ["network", "create", "--opt", "com.docker.network.bridge.host_binding_ipv4=127.0.0.1", network]);
  const binding = command("docker", ["network", "inspect", "--format", '{{index .Options "com.docker.network.bridge.host_binding_ipv4"}}', network]);
  if (binding !== "127.0.0.1") throw new Error("Existing project network has an unexpected bind address.");
  command("supabase", ["start", "--network-id", network]);
  console.log("Local Supabase started.");
} catch (error) {
  // CLI output may contain instance keys. Keep raw output out of logs.
  console.error(error.code === "ENOENT" ? "Docker-compatible CLI or Supabase CLI is unavailable." : "Local stack start failed. Verify the CLI version, container engine and loopback network.");
  process.exitCode = 1;
}
