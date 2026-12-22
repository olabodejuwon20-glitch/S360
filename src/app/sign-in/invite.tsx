"use client";

import { useEffect, useState } from "react";

export function PhoneInvite() {
  const [state, setState] = useState<"busy" | "error">();
  useEffect(() => {
    if (!location.hash.startsWith("#test=")) return;
    const token = location.hash.slice(6);
    history.replaceState(history.state, "", location.pathname);
    async function activate() {
      setState("busy");
      try {
        const result = await fetch("/auth/phone", { method:"POST", body:token, redirect:"error" });
        if (result.status === 204) {
          location.replace("/sign-in");
          return;
        }
      } catch { /* Show a recoverable error without logging the invitation. */ }
      setState("error");
    }
    void activate();
  }, []);
  if (state === "busy") return <p role="status">Opening test accounts…</p>;
  return state === "error" ? <p role="alert" className="notice">Test access unavailable. Reopen your private link or sign in below.</p> : null;
}
