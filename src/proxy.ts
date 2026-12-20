import { NextRequest, NextResponse } from "next/server";
import { sessionClient } from "@/lib/auth/client";
import { clearSession, noStore, redirectLocal } from "@/lib/auth/responses";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const auth = sessionClient(request.cookies, (updates) => {
    for (const { name, value } of updates) request.cookies.set(name, value);
    const prior = response.cookies.getAll();
    response = NextResponse.next({ request });
    for (const cookie of prior) response.cookies.set(cookie);
    for (const { name, value, options } of updates) response.cookies.set(name, value, options);
  });
  try {
    const { data, error } = await auth.auth.getUser();
    if (!error && data.user) return noStore(response);
  } catch { /* Deny when Auth cannot confirm the identity. */ }
  return clearSession(request, redirectLocal("/sign-in?error=expired", request));
}

export const config = { matcher: ["/session/:path*", "/workspace/:path*"] };
