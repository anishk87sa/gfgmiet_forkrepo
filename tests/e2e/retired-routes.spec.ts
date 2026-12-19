import { expect, test } from "@playwright/test";

test("campus ranking routes are retired while event results stay public", async ({
  page,
  request,
}) => {
  for (const path of [
    "/leaderboard",
    "/preview/leaderboard",
    "/preview/workspace?view=leaderboard",
    "/api/leaderboard",
    "/api/leaderboard/compare?handles=sample",
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
  }

  await page.goto("/");
  await expect(page.getByRole("link", { name: /leaderboard/i })).toHaveCount(0);
  await page.goto("/events/geeks2code-2026");
  await expect(page.getByRole("heading", { name: "Runtime Rebel" })).toBeVisible();
});
