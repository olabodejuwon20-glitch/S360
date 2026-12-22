import "server-only";
import { createHash, createHmac } from "node:crypto";
import { z } from "zod";
import { appConfig, demoEnabled } from "@/lib/env";

export const phoneCookie = "s360-phone-test";
const roleSchema = z.enum(["student", "teacher", "parent"]);
const expires = Date.parse("2026-12-30T23:00:00Z");

export function phoneProof() {
  if (demoEnabled()) return process.env.S360_PHONE_CI_PROOF;
  if (process.env.VERCEL_ENV !== "preview" ||
      process.env.VERCEL_GIT_COMMIT_REF !== "codex/real-learning-foundation" ||
      Date.now() >= expires ||
      appConfig().SUPABASE_URL !== "https://dcxvswrafnqyxqntqdbj.supabase.co") return;
  // Only the fingerprint of the private invitation belongs in the repository.
  return "0dbc1dd9c2258247e9c17d2095a5cb299661004433756a3119315700b6147c34";
}

export function validInvite(token: string | undefined): token is string {
  return !!token && /^[A-Za-z0-9_-]{43}$/.test(token) &&
    createHash("sha256").update(token).digest("hex") === phoneProof();
}

export function phoneLogin(role: string, token: string | undefined) {
  const parsed = roleSchema.safeParse(role);
  if (!parsed.success || !validInvite(token)) return null;
  return {
    email: "s360-phone-" + parsed.data + "@example.invalid",
    password: createHmac("sha256", token).update("S360-phone:" + parsed.data).digest("hex"),
  };
}
