import { expect, test } from "@playwright/test";

test("landing page leads to assigned-account sign-in on desktop and mobile", async ({ page }) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Shepherding the digital generation.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole("link", { name: "Sign in to your account" }).click();
    await expect(page).toHaveURL(/\/sign-in$/);
  }
});
