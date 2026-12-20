import { readFileSync } from "node:fs";
import { beforeAll, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { isPublicKey } from "../../src/lib/local-target";

let publicClient: () => SupabaseClient;
let fixtures: { email: string; password: string }[];
beforeAll(() => {
  process.loadEnvFile(".env.local");
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLIC_KEY;
  if (url !== "http://127.0.0.1:54321" || !key || !isPublicKey(key)) throw new Error("Local Auth configuration required.");
  publicClient = () => createClient(url,key,{ auth:{ persistSession:false, autoRefreshToken:false, detectSessionInUrl:false } });
  fixtures = JSON.parse(readFileSync(".local/fixtures.json","utf8"));
});

it("settles two distinct real sessions and rotates a refresh token", async () => {
  const clients = [publicClient(),publicClient()];
  const ids: string[] = [];
  for (const [i,client] of clients.entries()) {
    const login = await client.auth.signInWithPassword(fixtures[i]);
    if (login.error) throw new Error("Local sign-in failed: " + login.error.code + " (" + login.error.status + ")");
    expect(Boolean(login.data.session)).toBe(true);
    const current = await client.auth.getUser();
    expect(current.data.user?.email).toBe(fixtures[i].email);
    ids.push(current.data.user!.id);
    const refreshed = await client.auth.refreshSession();
    expect(Boolean(refreshed.data.session && refreshed.data.session.refresh_token !== login.data.session?.refresh_token)).toBe(true);
    expect(refreshed.data.user?.id).toBe(current.data.user?.id);
  }
  expect(new Set(ids).size).toBe(2);
  await clients[0].auth.signOut({scope:"local"});
  expect((await clients[0].auth.getUser()).data.user).toBeNull();
  expect((await clients[1].auth.getUser()).data.user?.email).toBe(fixtures[1].email);
  await clients[1].auth.signOut({scope:"local"});
});

it("provider explicitly refuses registration and anonymous sign-in", async () => {
  const provider = publicClient();
  // Reuse a fixture address so a misconfiguration cannot create a third account.
  const signup = await provider.auth.signUp(fixtures[0]);
  expect(signup.error?.code).toBe("signup_disabled");
  const anonymous = await provider.auth.signInAnonymously();
  expect(["anonymous_provider_disabled", "signup_disabled"]).toContain(anonymous.error?.code);
  expect(anonymous.data.session).toBeNull();
});
