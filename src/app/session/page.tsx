import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AuthFrame } from "@/components/auth-frame";
import { Button } from "@/components/ui/button";
import { sessionClient } from "@/lib/auth/client";

export const dynamic = "force-dynamic";

export default async function SessionPage() {
  const client = sessionClient(await cookies(), () => { /* Proxy persists rotations before this render. */ });
  const user = await client.auth.getUser().then(({ data }) => data.user).catch(() => null);
  if (!user) redirect("/sign-in?error=expired");
  return <AuthFrame>
    <h1>You’re signed in</h1>
    <p className="intro">{user.email}</p>
    <form action="/auth/sign-out" method="post"><Button type="submit">Sign out</Button></form>
  </AuthFrame>;
}
