import { Button } from "@/components/ui/button";

export function SignOut() {
  return <form action="/auth/sign-out" method="post"><Button type="submit">Sign out</Button></form>;
}
