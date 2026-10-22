import { test, expect } from "@playwright/test";
test("private pages redirect signed-out visitors and join explains college access", async ({
  page,
}) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/sign-in/);
  await page.goto("/join");
  await expect(
    page.getByRole("heading", { name: "Your people. Your next chapter." }),
  ).toBeVisible();
  await expect(
    page.getByText("@miet.ac.in", { exact: false }).first(),
  ).toBeVisible();
});
test("cancelled OAuth gives a local retry path", async ({ page }) => {
  await page.goto(
    "/auth/callback?error=access_denied&next=https://attacker.com",
  );
  await expect(page).toHaveURL(/\/sign-in\?error=/);
  await expect(
    page.getByRole("heading", { name: "Welcome back, builder." }),
  ).toBeVisible();
});
test("membership deletion outcomes remain visible after redirect", async ({
  page,
}) => {
  await page.goto(
    "/join?error=Profile%20data%20removed%2C%20but%20account%20removal%20needs%20an%20organizer.",
  );
  await expect(page.locator('main').getByRole("alert")).toContainText(
    "account removal needs an organizer",
  );
  await page.goto("/join?saved=1");
  await expect(page.getByRole("status").first()).toContainText(
    "membership has been removed",
  );
});
