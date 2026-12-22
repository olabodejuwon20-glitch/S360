import { Button } from "@/components/ui/button";
import { demoLogin } from "@/lib/env";

const roles = [
  ["student", "Student", "M2 9l10-5 10 5-10 5z M6 11v5q6 5 12 0v-5 M22 9v7"],
  ["teacher", "Teacher", "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"],
  ["parent", "Parent", "M12 21S2 15 2 9a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-10 12-10 12Z"],
] as const;

export function DemoAccounts({ phone }: { phone: boolean }) {
  return <section className="quick-access" aria-label="Quick login">
    <h2>Quick login</h2>
    <div className="role-options">
      {roles.filter(([role]) => phone || demoLogin(role)).map(([role, title, path]) =>
        <form key={role} method="post" action={"/auth/sign-in?demo=" + role}>
          <Button type="submit" aria-label={"Use " + role + " account"}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={path}/></svg>
            {title}
          </Button>
        </form>)}
    </div>
    {phone && <form action="/auth/phone?forget=1" method="post">
      <p>Test accounts only · Access lasts one hour.</p>
      <button type="submit">Remove quick login</button>
    </form>}
    <p className="access-divider">or use email</p>
  </section>;
}
