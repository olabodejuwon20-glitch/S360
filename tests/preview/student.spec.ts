import { expect, test } from "@playwright/test";

test("student preview opens without auth and navigates at narrow and desktop widths", async ({ page }) => {
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/preview/student");
    await expect(page.getByRole("heading", { name: "Good morning, Tolu" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole("button", { name: "View lesson →" }).click();
    await expect(page.getByRole("heading", { name: "What we’re learning" })).toBeVisible();
    await page.getByRole("button", { name: "Open this week’s activities" }).click();
    await expect(page.getByRole("heading", { name: "Your week of learning" })).toBeVisible();
    await page.getByRole("navigation").getByRole("button", { name: "SafeSpace" }).click();
    await expect(page.getByRole("heading", { name: "No messages can be sent here" })).toBeVisible();
    await expect(page.getByRole("textbox")).toHaveCount(0);
  }
});

test("activity completion updates progress once and reset clears it", async ({ page }) => {
  await page.goto("/preview/student");
  await page.getByRole("button", { name: "Start activity →" }).click();
  await expect(page.getByRole("button", { name: "Select an answer to continue" })).toBeDisabled();
  await page.getByLabel("Ignore them", { exact: true }).check();
  await expect(page.getByRole("status")).toContainText("Try again");
  await page.getByLabel("Invite them to join you").check();
  await page.getByRole("button", { name: "Complete activity", exact: true }).click();
  await page.getByRole("button", { name: "See my progress" }).click();
  await expect(page.getByRole("heading", { name: "1", exact: true })).toBeVisible();
  await page.getByRole("navigation").getByRole("button", { name: "Profile" }).click();
  await page.getByRole("button", { name: "Reset demo" }).click();
  await expect(page.getByRole("status")).toContainText("Demo progress has been cleared");
  await page.getByRole("button", { name: "Back to learning" }).click();
  await page.getByRole("button", { name: "See my progress" }).click();
  await expect(page.getByRole("heading", { name: "0", exact: true })).toBeVisible();
});
