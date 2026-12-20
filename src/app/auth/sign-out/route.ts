import type { NextRequest } from "next/server";
import { clearSession, redirectLocal, rejectOrigin, writableClient } from "@/lib/auth/responses";

export async function POST(request: NextRequest) {
  const rejected = rejectOrigin(request);
  if (rejected) return rejected;
  const response = redirectLocal("/sign-in?signedOut=1", request);
  try { await writableClient(request, response).auth.signOut({ scope: "local" }); }
  catch { /* Always end access from this browser, including during provider outages. */ }
  return clearSession(request, response);
}
