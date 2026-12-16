import { describe, expect, it } from "vitest";
import { readCredentials } from "../../src/lib/auth/login-input";

async function read(form: URLSearchParams | string) {
  return readCredentials(new Request("http://127.0.0.1/auth/sign-in", { method: "POST", body: form }));
}

describe("server login input", () => {
  const valid = { email: "adult.one@example.invalid", password: "a synthetic input" };
  it("accepts only the two expected fields", async () => {
    expect(await read(new URLSearchParams(valid))).toEqual(valid);
    for (const extra of ["role","organization_id","guardian"]) {
      expect(await read(new URLSearchParams({ ...valid, [extra]: "unused" }))).toBeNull();
    }
  });
  it("rejects malformed, duplicate, oversized and unsupported bodies", async () => {
    const duplicate = new URLSearchParams(valid);
    duplicate.append("email", valid.email);
    for (const form of [duplicate, new URLSearchParams({ ...valid, email: "bad" }), new URLSearchParams({ ...valid, password: "" }), new URLSearchParams({ ...valid, password: "a".repeat(5000) }), "{}"]) {
      expect(await read(form)).toBeNull();
    }
  });
});
