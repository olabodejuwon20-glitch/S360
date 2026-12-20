import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

function fixtures(): { email: string; password: string }[] { return JSON.parse(readFileSync(".local/fixtures.json","utf8")); }

async function login(page: Page, index: number) {
  const adult = fixtures()[index];
  await page.goto("/sign-in");
  await page.getByLabel("Email address").fill(adult.email);
  // Keep the generated credential out of Playwright's action logs on failure.
  await page.getByLabel("Password", { exact: true }).evaluate((input, value) => {
    (input as HTMLInputElement).value = value;
  }, adult.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "Access not assigned yet" })).toBeVisible();
  await expect(page.getByText(adult.email, { exact: true })).toBeVisible();
}

test("accessible blank sign-in at mobile and desktop widths", async ({ page }, info) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({width, height: 800});
    await page.goto("/sign-in");
    await expect(page.getByRole("heading",{name:"Sign in",exact:true})).toBeVisible();
    await expect(page.getByLabel("Password", {exact:true})).toHaveAttribute("autocomplete","current-password");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Email address")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Password",{exact:true})).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button",{name:"Sign in"})).toBeFocused();
    await page.screenshot({path: info.outputPath("sign-in-" + width + ".png"), fullPage:true});
  }
});

test("isolates sessions across browsers and sign-out", async ({browser}) => {
  const first = await browser.newContext({ baseURL: "http://127.0.0.1:3000" });
  const second = await browser.newContext({ baseURL: "http://127.0.0.1:3000" });
  try {
    const a = await first.newPage(), b = await second.newPage();
    await login(a,0); await login(b,1);
    const response = await a.reload();
    expect(response?.headers()["cache-control"]).toContain("no-store");
    const cookies = (await first.cookies()).filter(c=>c.name.startsWith("s360-session"));
    expect(cookies.length > 0 && cookies.every(c=>c.httpOnly && c.sameSite === "Lax")).toBe(true);
    await a.getByRole("button",{name:"Sign out"}).click();
    await expect(a.getByRole("status")).toHaveText("You have signed out of this browser.");
    await a.goto("/session");
    await expect(a).toHaveURL(/\/sign-in/);
    await b.reload();
    await expect(b.getByText(fixtures()[1].email,{exact:true})).toBeVisible();
  } finally { await first.close(); await second.close(); }
});

test("invalid session, wrong credentials, and untrusted form origins fail closed", async ({page,request,context}) => {
  await context.addCookies([{name:"s360-session",value:"invalid",url:"http://127.0.0.1:3000"}]);
  await page.goto("/session");
  await expect(page).toHaveURL(/\/sign-in/);
  for (const endpoint of ["/auth/sign-in","/auth/sign-out"]) {
    const response = await request.post(endpoint,{headers:{origin:"https://example.invalid"},form:{}});
    expect(response.status()).toBe(403);
  }
  for (const email of [fixtures()[0].email,"unknown@example.invalid"]) {
    await page.goto("/sign-in");
    await page.getByLabel("Email address").fill(email);
    await page.getByLabel("Password",{exact:true}).fill("synthetic incorrect input");
    await page.getByRole("button",{name:"Sign in"}).click();
    await expect(page.getByRole("alert")).toHaveText("Check your email address and password, then try again.");
  }
});

test("reduced local sign-in budget rejects the second request in its window", async ({ request }) => {
  const origin = "http://127.0.0.1:3001";
  const options = { form: {}, headers: { origin }, maxRedirects: 0 };
  const first = await request.post(origin + "/auth/sign-in", options);
  const second = await request.post(origin + "/auth/sign-in", options);
  expect(first.headers().location).toContain("error=credentials");
  expect(second.headers().location).toContain("error=limited");
});

test("a browser still resolves the same identity after real access-token expiry", async ({ page, context }) => {
  test.setTimeout(240_000);
  await login(page, 0);
  const before = (await context.cookies()).filter(c => c.name.startsWith("s360-session")).map(c => c.value).join("");
  // The pinned local Auth config expires access tokens after 180 seconds.
  await new Promise(resolve => setTimeout(resolve, 185_000));
  await page.reload();
  await expect(page.getByText(fixtures()[0].email, { exact: true })).toBeVisible();
  const after = (await context.cookies()).filter(c => c.name.startsWith("s360-session")).map(c => c.value).join("");
  expect(before.length > 0 && after.length > 0 && before !== after).toBe(true);
});

test("a provider outage denies a valid browser session", async ({page}) => {
  await login(page,0);
  await page.goto("http://127.0.0.1:3001/session");
  await expect(page).toHaveURL(/:3001\/sign-in/);
  await expect(page.getByRole("heading",{name:"Access not assigned yet"})).toHaveCount(0);
});
