import { Button } from "@/components/ui/button";
import { demoLogin } from "@/lib/env";

export function DemoAccounts() {
  return <div className="mb-5 grid gap-2">
    {["student", "teacher", "parent"].filter(role => demoLogin(role)).map(role =>
      <form key={role} method="post" action={"/auth/sign-in?demo=" + role}>
        <Button type="submit">Use {role} account</Button>
      </form>)}
  </div>;
}
