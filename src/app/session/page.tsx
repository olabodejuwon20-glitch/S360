import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthFrame } from "@/components/auth-frame";
import { Button } from "@/components/ui/button";
import { currentAccess } from "@/lib/auth/access";

export default async function SessionPage() {
  const { memberships, user } = await currentAccess();
  const links = memberships.map(m => ({
    href: "/workspace/" + m.role + "?organization=" + m.organization_id,
    label: m.s360_organizations?.name + " · " + m.role
  }));
  if (links.length === 1) redirect(links[0].href);
  return <AuthFrame>
    <h1>{links.length ? "Choose a workspace" : "Access not assigned yet"}</h1>
    <p className="intro">{user.email}</p>
    {links.map(link => <p className="intro" key={link.href}><Link href={link.href}>{link.label}</Link></p>)}
    <form action="/auth/sign-out" method="post"><Button type="submit">Sign out</Button></form>
  </AuthFrame>;
}
