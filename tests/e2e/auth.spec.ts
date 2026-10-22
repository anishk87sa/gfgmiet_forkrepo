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
