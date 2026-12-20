import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { brand } from "../../src/brand/config.ts";
import { isLoopbackOrigin, isPublicKey } from "../../src/lib/local-target.ts";
import { makeLoginLimit } from "../../src/lib/auth/limit.ts";

test("accepts only canonical HTTP IPv4 loopback origins", () => {
  assert.equal(isLoopbackOrigin("http://127.0.0.1:54321"), true);
  for (const origin of ["https://example.invalid","http://0.0.0.0:3000","http://127.0.0.1/path","http://user@127.0.0.1","http://127.0.0.1?key=1","http://127.0.0.1.evil.invalid","invalid"]) assert.equal(isLoopbackOrigin(origin), false);
});

test("web config accepts public keys and rejects privileged or malformed key classes", () => {
  const roleKey = role => ["header",Buffer.from(JSON.stringify({ role })).toString("base64url"),"signature"].join(".");
  assert.equal(isPublicKey("sb_publishable_synthetic"), true);
  assert.equal(isPublicKey(roleKey("anon")), true);
  for (const key of [roleKey("service_role"),roleKey("authenticated"),"sb_secret_placeholder","malformed","a.b.c"]) assert.equal(isPublicKey(key), false);
});

test("local throttle denies excess requests and expires on the window boundary", () => {
  const permit = makeLoginLimit(2, 1000);
  assert.equal(permit(100), true);
  assert.equal(permit(101), true);
  assert.equal(permit(1099), false);
  assert.equal(permit(1100), true);
});

function luminance(hex) {
  const [r,g,b] = hex.match(/[a-f0-9]{2}/gi).map(h => {
    const s = parseInt(h,16)/255;
    return s <= 0.04045 ? s/12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return r*0.2126 + g*0.7152 + b*0.0722;
}
test("brand text and button pairs meet AA normal-text contrast", () => {
  const c = brand.colors;
  for (const [a,b] of [[c.ink,c.background],[c.ink,c.surface],[c.muted,c.surface],[c.surface,c.action],[c.surface,c.actionHover],[c.danger,c.surface],[c.surface,c.navy],[c.onHill,c.nearHill]]) {
    const [low,high] = [luminance(a),luminance(b)].sort((a,b)=>a-b);
    assert.ok((high+.05)/(low+.05) >= 4.5);
  }
});
test("Supabase config keeps public signup closed and allows assigned email logins and exposes only the two application schemas", () => {
  const config = readFileSync(new URL("../../supabase/config.toml",import.meta.url),"utf8");
  function section(name) { return config.split("["+name+"]")[1].split(/\n\s*\[/)[0]; }
  for (const name of ["auth","auth.sms"]) assert.match(section(name),/^enable_signup = false$/m);
  assert.match(section("auth.email"),/^enable_signup = true$/m);
  assert.match(section("auth"),/^enable_anonymous_sign_ins = false$/m);
  assert.match(section("api"),/^schemas = \["public", "s360_api"\]$/m);
});
