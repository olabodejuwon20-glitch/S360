import { expect, test } from "@playwright/test";

test("the legacy preview routes visitors to sign-in", async ({ page }) => {
  await page.goto("/preview/student");
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
});
