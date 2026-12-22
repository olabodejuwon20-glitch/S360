import { cookies } from "next/headers";
import { phoneCookie, validInvite } from "@/lib/auth/phone";
import { PhoneInvite } from "./invite";
import "./sign-in.css";
import { demoEnabled } from "@/lib/env";
import { DemoAccounts } from "./demo";
import { AuthFrame } from "@/components/auth-frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const messages = {
  credentials: "Check your email address and password, then try again.",
  unavailable: "Sign-in is temporarily unavailable. Please try again later.",
  limited: "Please wait a minute before trying again.",
  expired: "Your session has ended. Sign in again to continue.",
};

export default async function SignIn({ searchParams }: { searchParams: Promise<{ error?: string; signedOut?: string }> }) {
  const { error, signedOut } = await searchParams;
  const message = error && Object.hasOwn(messages, error) ? messages[error as keyof typeof messages] : "";
  const phone = validInvite((await cookies()).get(phoneCookie)?.value);
  return <AuthFrame>
    <div className="access-form">
    <PhoneInvite />
    <h1>Sign in</h1>
    {!phone && <p className="intro">Use your assigned account to continue.</p>}
    {!error && signedOut === "1" && <p role="status" className="intro">You have signed out of this browser.</p>}
    {message && <p role="alert" className="notice" id="status">{message}</p>}
    {(phone || demoEnabled()) && <DemoAccounts phone={phone} />}
    <form method="post" action="/auth/sign-in" aria-describedby={message ? "status" : undefined}>
      <label htmlFor="email">Email address</label>
      <Input id="email" name="email" type="email" autoComplete="username" inputMode="email" required maxLength={254} />
      <label htmlFor="password">Password</label>
      <Input id="password" name="password" type="password" autoComplete="current-password" required maxLength={256} />
      <Button type="submit">Sign in <span aria-hidden="true">→</span></Button>
    </form>
    <p className="shared-note">On a shared phone? Sign out when you finish and skip saving your password.</p>
    </div>
  </AuthFrame>;
}
