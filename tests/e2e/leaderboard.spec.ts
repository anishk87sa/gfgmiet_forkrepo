import { test, expect } from "@playwright/test";
test("public leaderboard has honest empty state and two ranking modes", async ({
  page,
}) => {
  await page.goto("/leaderboard");
  await expect(
    page.getByRole("heading", {
      name: "A little progress. A shared ambition.",
    }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Problems solved", exact: true })
    .click();
  await expect(page).toHaveURL(/order=solved/);
  await expect(
    page.getByText("No verified members yet.", { exact: true }),
  ).toBeVisible();
});
