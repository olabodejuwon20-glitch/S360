"use client";

import { Button } from "@/components/ui/button";

export function DemoAccounts() {
  return <div className="mb-5 grid gap-2">
    {["student", "teacher", "parent"].map(role => <Button key={role} onClick={() => {
      const email = document.querySelector<HTMLInputElement>("#email");
      const password = document.querySelector<HTMLInputElement>("#password");
      if (email && password) {
        email.value = role + "@example.com";
        password.value = role[0].toUpperCase() + role.slice(1) + "s123!";
      }
    }}>Use {role} account</Button>)}
  </div>;
}
