import { phoneCookie, phoneLogin } from "@/lib/auth/phone";
import { demoLogin } from "@/lib/env";
import type { NextRequest } from "next/server";
import { allowLogin } from "@/lib/auth/limit";
import { readCredentials } from "@/lib/auth/login-input";
import { redirectLocal, rejectOrigin, writableClient } from "@/lib/auth/responses";

export async function POST(request: NextRequest) {
  const rejected = rejectOrigin(request);
  if (rejected) return rejected;
  if (!allowLogin()) return redirectLocal("/sign-in?error=limited", request);
  try {
    const role = request.nextUrl.searchParams.get("demo");
    const credentials = role !== null
      ? phoneLogin(role, request.cookies.get(phoneCookie)?.value) ?? demoLogin(role)
      : await readCredentials(request);
    if (!credentials) return redirectLocal("/sign-in?error=credentials", request);
    const response = redirectLocal("/session", request);
    const { data, error } = await writableClient(request, response).auth.signInWithPassword(credentials);
    if (error || !data.session) {
      const reason = error?.status === 429 ? "limited" : error?.status && error.status < 500 ? "credentials" : "unavailable";
      return redirectLocal("/sign-in?error=" + reason, request);
    }
    return response;
  } catch { return redirectLocal("/sign-in?error=unavailable", request); }
}
