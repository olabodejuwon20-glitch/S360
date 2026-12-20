import "server-only";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { appConfig } from "@/lib/env";

import type { Database } from "@/types/database.generated";

export const sessionCookie = "s360-session";

export type CookieUpdate = { name: string; value: string; options: CookieOptions };
type CookieJar = { getAll(): { name: string; value: string }[] };

export function sessionClient(jar: CookieJar, write: (cookies: CookieUpdate[]) => void) {
  const env = appConfig();
  return createServerClient<Database>(env.SUPABASE_URL, env.SUPABASE_PUBLIC_KEY, {
    cookieOptions: { name: sessionCookie, httpOnly: true, sameSite: "lax", secure: env.APP_ORIGIN.startsWith("https:"), path: "/" },
    cookies: { getAll: () => jar.getAll(), setAll: write },
    global: { fetch: (url, init) => fetch(url, { ...init, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(30000) }) },
  });
}

export function isSessionCookie(name: string) {
  return name === sessionCookie || /^s360-session\.\d+$/.test(name);
}
