import { expect, test } from "@playwright/test";

async function signIn(page: import("@playwright/test").Page, role: "student" | "teacher") {
  await page.goto("/sign-in");
  await page.getByRole("button", { name: `Use ${role} account` }).click();
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`/workspace/${role}\\?organization=`));
}

test("teacher publishes a real lesson for a student who joined with the generated class code", async ({ browser }) => {
  test.setTimeout(180_000);
  const teacher = await browser.newContext({ baseURL: "http://127.0.0.1:3011" });
  const student = await browser.newContext({ baseURL: "http://127.0.0.1:3011" });
  const label = `Functional class ${Date.now()}`;
  const lesson = `Functional lesson ${Date.now()}`;

  try {
    const teacherPage = await teacher.newPage();
    await signIn(teacherPage, "teacher");
    await teacherPage.getByLabel("Class name").fill(label);
    await teacherPage.getByRole("button", { name: "Create class" }).click();
    await teacherPage.waitForTimeout(2_000);
    await teacherPage.reload();
    await expect(teacherPage.getByRole("strong", { name: label })).toBeVisible();
    const code = await teacherPage.locator("code").filter({ hasText: /^[A-Z0-9]{8}$/ }).last().textContent();
    expect(code).toMatch(/^[A-Z0-9]{8}$/);

    const studentPage = await student.newPage();
    await signIn(studentPage, "student");
    await studentPage.getByLabel("Class code").fill(code!);
    await studentPage.getByRole("button", { name: "Join class" }).click();
    await studentPage.waitForTimeout(2_000);
    await studentPage.reload();
    await expect(studentPage.getByText("Nothing published yet")).toBeVisible();

    await teacherPage.getByLabel("Class").selectOption({ label });
    await teacherPage.getByLabel("Lesson title").fill(lesson);
    await teacherPage.getByLabel("Bible passage").fill("James 1:19");
    await teacherPage.getByLabel("Lesson content").fill("Listen carefully, speak thoughtfully, and practise patience this week.");
    await teacherPage.getByLabel("Date").fill("2026-12-18");
    await teacherPage.getByRole("button", { name: "Publish lesson" }).click();
    await teacherPage.waitForTimeout(2_000);
    await teacherPage.reload();
    await expect(teacherPage.getByText(lesson, { exact: true })).toBeVisible();

    await studentPage.reload();
    await expect(studentPage.getByText(lesson, { exact: true })).toBeVisible();
    await expect(studentPage.getByText("Listen carefully, speak thoughtfully, and practise patience this week.")).toBeVisible();
  } finally {
    await teacher.close();
    await student.close();
  }
});
