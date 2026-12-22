import { NextRequest, NextResponse } from "next/server";
import { appConfig } from "@/lib/env";
import { noStore, redirectLocal, rejectOrigin } from "@/lib/auth/responses";
import { phoneCookie, validInvite } from "@/lib/auth/phone";

export async function POST(request: NextRequest) {
  const denied = rejectOrigin(request);
  if (denied) return denied;
  if (request.nextUrl.searchParams.has("forget")) {
    const response = redirectLocal("/sign-in", request);
    response.cookies.delete(phoneCookie);
    return response;
  }
  if (request.headers.get("content-length") !== "43" || !request.headers.get("content-type")?.startsWith("text/plain"))
    return noStore(new NextResponse(null, { status: 400 }));
  const token = await request.text();
  if (!validInvite(token)) return noStore(new NextResponse(null, { status: 403 }));
  const response = noStore(new NextResponse(null, { status: 204 }));
  response.cookies.set(phoneCookie, token, { httpOnly: true, secure: appConfig().APP_ORIGIN.startsWith("https:"),
    sameSite: "lax", path: "/", maxAge: 3600 });
  return response;
}
