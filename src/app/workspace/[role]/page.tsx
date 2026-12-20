import Link from "next/link";
import { notFound } from "next/navigation";
import { currentAccess } from "@/lib/auth/access";
import { loadLearning } from "./data";
import { Teacher } from "./teacher";
import { Student } from "./student";
import { SignOut } from "./sign-out";
import "../../preview/student/student.css";
import "../workspace.css";

export const dynamic = "force-dynamic";
type Query = { organization?: string; view?: string; id?: string };

export default async function Workspace({ params, searchParams }: {
  params: Promise<{ role: string }>; searchParams: Promise<Query>;
}) {
  const { role } = await params;
  if (!["teacher","student","parent"].includes(role)) notFound();
  const query = await searchParams;
  const access = await currentAccess();
  const member = access.memberships.find(m => m.organization_id === query.organization && m.role === role);
  if (!member?.s360_organizations) return <main className="workspace-denied">
    <h1>This workspace is unavailable</h1><p>You do not have an active assignment for this workspace.</p>
    <Link href="/session">Return to your workspaces</Link></main>;
  const organization = member.s360_organizations.name;
  if (role === "parent") return <div className="workspace-shell mobile">
    <main className="workspace-main" id="workspace-main">
      <p className="workspace-label">Parent · {organization}</p><h1>No child linked yet</h1>
      <p>Learning progress requires a verified parent connection.</p><SignOut />
    </main></div>;
  const data = await loadLearning(access, member.organization_id, role === "teacher");
  return role === "teacher" ? <Teacher data={data} organization={organization} />
    : <Student data={data} organization={organization} view={query.view} id={query.id} />;
}
