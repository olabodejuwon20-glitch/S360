import { expect, test } from "@playwright/test";

test("private phone invitation supports each role and can be removed", async ({ page, context }) => {
  const invite = process.env.S360_PHONE_CI_INVITE;
  test.skip(!invite, "Disposable CI accounts only");
  await page.setViewportSize({width:320,height:740});
  const denied = await page.request.post("/auth/phone", {data:"x".repeat(43), headers:{"content-type":"text/plain",origin:"http://127.0.0.1:3011"}});
  expect(denied.status()).toBe(403);
  await page.goto("/sign-in#test="+invite);
  await expect.poll(async ()=>(await context.cookies()).some(c=>c.name==="s360-phone-test" && c.httpOnly)).toBe(true);
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByRole("button",{name:"Remove quick login"})).toBeVisible();
  for (const width of [320,360,390,430,768,1280]) {
    await page.setViewportSize({width,height:800});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const role of ["student","teacher","parent"]) {
      await expect(page.getByRole("button",{name:"Use "+role+" account"})).toBeInViewport();
    }
  }
  await page.setViewportSize({width:360,height:760});
  for (const role of ["teacher","student","parent"]) {
    await page.getByRole("button",{name:"Use "+role+" account"}).click();
    await expect(page).toHaveURL(new RegExp("/workspace/"+role));
    await expect(page.getByText(/Phone test/).first()).toBeVisible();
    await page.getByRole("button",{name:"Sign out"}).click();
    await expect(page).toHaveURL(/signedOut=1/);
  }
  await page.getByRole("button",{name:"Remove quick login"}).click();
  await expect(page).toHaveURL(/\/sign-in$/);
  expect((await context.cookies()).some(c=>c.name==="s360-phone-test")).toBe(false);
});
