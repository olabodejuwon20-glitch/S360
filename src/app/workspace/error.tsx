"use client";

import { Button } from "@/components/ui/button";

export default function WorkspaceError({ reset }: { reset: () => void }) {
  return <main className="site"><h1>We couldn’t load your workspace</h1>
    <p className="intro">Check your connection and try again.</p>
    <Button onClick={reset}>Try again</Button>
    <form action="/auth/sign-out" method="post"><Button type="submit">Sign out</Button></form>
  </main>;
}
