import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sessionClient } from "./client";

export async function currentAccess() {
  const db = sessionClient(await cookies(), () => {});
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/sign-in?error=expired");
  const { data, error } = await db.from("s360_memberships")
    .select("organization_id,role,s360_organizations(name,is_demo)")
    .eq("user_id", user.id).eq("active", true);
  if (error) throw new Error("Please retry verifying your workspace.");
  return { db, user, memberships: data };
}
