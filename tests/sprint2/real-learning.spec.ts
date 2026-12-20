import { expect, test, type Page } from "@playwright/test";
import { lagosDate } from "../../src/lib/learning";

async function login(page: Page, role: "teacher" | "student") {
  await page.goto("/sign-in");
  await page.getByRole("button", { name: "Use " + role + " account" }).click();
  await expect(page).toHaveURL(new RegExp("/workspace/" + role));
  await expect(page.locator("#workspace-main")).toBeVisible();
}

test("draft, release, enrolment, submission and private practice survive a new session", async ({ browser, baseURL }) => {
  test.skip(process.env.S360_LEARNING_E2E !== "1", "Requires an isolated, disposable learning database");
  const teacher = await browser.newPage({ baseURL, viewport: { width: 1280, height: 850 } });
  const student = await browser.newPage({ baseURL, viewport: { width: 320, height: 800 } });
  const label = "Class " + Date.now();
  const title = "Draft " + Date.now();
  try {
    await login(teacher, "teacher");
    await teacher.getByLabel("Class name").fill(label);
    await teacher.getByRole("button", { name: "Create class" }).click();
    const row = teacher.locator("#classes li").filter({ hasText: label });
    await expect(row.locator("code")).toHaveText(/^[0-9A-F]{8}$/);
    const code = await row.locator("code").innerText();
    await login(student, "student");
    await student.getByLabel("Class code").fill(code.toLowerCase());
    await student.getByRole("button", { name: "Join class" }).click();
    await expect(student.getByText(label, { exact: true })).toBeVisible();

    const editor = teacher.locator("#new");
    await editor.locator("select").selectOption({ label });
    await editor.getByLabel("Lesson title").fill(title);
    await editor.getByLabel("Lesson content").fill("Listen carefully.");
    await editor.getByLabel("Lesson date").fill(lagosDate());
    await editor.getByRole("button", { name: "Save draft" }).click();
    const draft = teacher.locator("article").filter({ hasText: title });
    await expect(draft).toBeVisible();
    await student.reload();
    await expect(student.getByText("Nothing published yet")).toBeVisible();
    await expect(student.getByText(title)).toHaveCount(0);
    await draft.getByText("Edit lesson", {exact:true}).click();
    const final = "Published " + title;
    await draft.getByLabel("Lesson title").fill(final);
    await draft.getByRole("button", { name: "Publish lesson" }).click();
    await expect(draft.getByText("Read lesson")).toBeVisible();
    await draft.getByText("Add activity", {exact:true}).click();
    await draft.getByLabel("Activity title").fill("Listening");
    await draft.getByLabel("Question").fill("What comes first?");
    await draft.getByLabel("Choice A").fill("Listen");
    await draft.getByLabel("Choice B").fill("Interrupt");
    await draft.getByLabel("Correct answer").selectOption("0");
    await draft.getByRole("button", {name:"Publish activity"}).click();
    await expect(draft.getByRole("heading",{name:"Listening"})).toBeVisible();

    await student.reload();
    await expect(student.getByRole("heading",{name:final})).toBeVisible();
    await student.getByRole("link",{name:/View lesson/}).click();
    await expect(student.getByText("Listen carefully.")).toBeVisible();
    await student.getByRole("link",{name:/Listening/}).click();
    await student.getByLabel("Listen",{exact:true}).check();
    await student.getByRole("button",{name:"Submit answer"}).click();
    await expect(student.getByText("Activity completed")).toBeVisible();
    await student.reload();
    await expect(student.getByText("Correct",{exact:true})).toBeVisible();
    await expect(student.getByRole("button",{name:"Submit answer"})).toHaveCount(0);
    await student.getByRole("link",{name:"Start private practice"}).click();
    await student.getByLabel("Interrupt").check();
    await student.getByRole("button",{name:"Check my answers"}).click();
    await expect(student.getByText(/Latest score · 0 \/ 1/)).toBeVisible();
    await student.getByLabel("Listen",{exact:true}).check();
    await student.getByRole("button",{name:"Score again"}).click();
    await expect(student.getByText(/Latest score · 1 \/ 1/)).toBeVisible();
    await student.getByRole("button",{name:"Sign out"}).click();
    await expect(student).toHaveURL(/sign-in/);
    await login(student,"student");
    await student.getByRole("link",{name:/My progress/}).click();
    await expect(student.getByText("1 of 1 completed")).toBeVisible();
    await expect(student.getByText(/^1 \/ 1 ·/)).toBeVisible();
    expect(await student.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally {
    await teacher.close();
    await student.close();
  }
});
