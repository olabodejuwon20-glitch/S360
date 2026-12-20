import "server-only";
import { z } from "zod";
import { isLoopbackOrigin, isPublicKey } from "./local-target";

function trustedOrigin(value: string) {
  try {
    const url = new URL(value);
    return isLoopbackOrigin(value) || (url.protocol === "https:" && url.origin === value);
  } catch { return false; }
}

const config = z.object({
  APP_ORIGIN: z.string().refine(trustedOrigin),
  SUPABASE_URL: z.string().refine(value => isLoopbackOrigin(value) || value === "https://dcxvswrafnqyxqntqdbj.supabase.co"),
  SUPABASE_PUBLIC_KEY: z.string().refine(isPublicKey),
});

export function configuredOrigin(origin: string | null) {
  if (!origin) return false;
  if (origin === appConfig().APP_ORIGIN) return true;
  return process.env.VERCEL === "1" && [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]
    .some(host => !!host && origin === "https://" + host);
}

export function appConfig() {
  const env = process.env;
  const pair = env.SUPABASE_URL && env.SUPABASE_PUBLIC_KEY;
  const parsed = config.safeParse({
    APP_ORIGIN: env.APP_ORIGIN || (env.VERCEL_URL ? "https://" + env.VERCEL_URL : undefined),
    SUPABASE_URL: pair ? env.SUPABASE_URL : env.NEXT_PUBLIC_SUPABASE_URL,
    SUPABASE_PUBLIC_KEY: pair ? env.SUPABASE_PUBLIC_KEY : env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });
  if (!parsed.success) throw new Error("Missing or invalid server configuration.");
  return parsed.data;
}

export function demoEnabled() {
  return process.env.APP_ENV === "demo" && process.env.ENABLE_DEMO_LOGIN === "true"
    && isLoopbackOrigin(process.env.APP_ORIGIN ?? "") && isLoopbackOrigin(appConfig().SUPABASE_URL);
}

export function demoLogin(role: string) {
  if (!["teacher", "student", "parent"].includes(role) || !demoEnabled()) return null;
  const password = process.env["S360_DEMO_" + role.toUpperCase() + "_PASSWORD"];
  return password ? { email: role + "@example.com", password } : null;
}
