import { NextRequest, NextResponse } from "next/server";
import { appConfig, configuredOrigin } from "@/lib/env";
import { isSessionCookie, sessionClient } from "./client";

export function noStore(response: NextResponse) {
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  return response;
}

export function redirectLocal(path: string, request?: NextRequest) {
  const origin = request?.nextUrl.origin ?? null;
  return noStore(NextResponse.redirect(new URL(path, origin && configuredOrigin(origin) ? origin : appConfig().APP_ORIGIN), 303));
}

export function rejectOrigin(request: NextRequest) {
  if (configuredOrigin(request.headers.get("origin"))) return null;
  return noStore(new NextResponse("Request origin rejected.", { status: 403 }));
}

export function writableClient(request: NextRequest, response: NextResponse) {
  return sessionClient(request.cookies, (updates) => {
    for (const { name, value, options } of updates) response.cookies.set(name, value, options);
  });
}

export function clearSession(request: NextRequest, response: NextResponse) {
  for (const { name } of [...request.cookies.getAll(), ...response.cookies.getAll()]) {
    if (isSessionCookie(name)) response.cookies.set(name, "", { path: "/", httpOnly: true, sameSite: "lax", maxAge: 0 });
  }
  return response;
}
