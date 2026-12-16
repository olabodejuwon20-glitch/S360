import "server-only";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { localConfig } from "@/lib/env";

export const sessionCookie = "s360-session";

export type CookieUpdate = { name: string; value: string; options: CookieOptions };
type CookieJar = { getAll(): { name: string; value: string }[] };

export function sessionClient(jar: CookieJar, write: (cookies: CookieUpdate[]) => void) {
  const env = localConfig();
  return createServerClient(env.SUPABASE_URL, env.SUPABASE_PUBLIC_KEY, {
    cookieOptions: { name: sessionCookie, httpOnly: true, sameSite: "lax", secure: false, path: "/" },
    cookies: { getAll: () => jar.getAll(), setAll: write },
    global: { fetch: (url, init) => fetch(url, { ...init, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(5000) }) },
  });
}

export function isSessionCookie(name: string) {
  return name === sessionCookie || /^s360-session\.\d+$/.test(name);
}
