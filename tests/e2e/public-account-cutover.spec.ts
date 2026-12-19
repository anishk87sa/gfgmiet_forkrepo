import { expect, test } from "@playwright/test";

test("member pages and services are retired", async ({ request }) => {
  for (const path of [
    "/sign-in",
    "/join",
    "/dashboard",
    "/profile",
    "/settings",
    "/admin",
    "/preview/workspace",
    "/auth/callback",
    "/api/member/session",
    "/api/learning/state",
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
  }
});

test("the public overview displays browser learning without account requests", async ({ page }) => {
  const accountRequests: string[] = [];
  await page.route(/\/api\/(?:member|learning)\//, async (route) => {
    accountRequests.push(new URL(route.request().url()).pathname);
    await route.abort();
  });
  await page.addInitScript(() =>
    localStorage.setItem(
      "gfgmiet:learning:v1",
      JSON.stringify({ completedIds: ["dsa-foundations-language"], bookmarkIds: ["cs50"] }),
    ),
  );
  await page.goto("/");
  await expect(page.getByRole("link", { name: /sign in|join with miet email|my workspace/i })).toHaveCount(0);
  await page.goto("/learning");
  await expect(page.getByRole("progressbar", { name: "DSA foundations completion" })).toHaveAttribute("value", "1");
  await expect(page.getByRole("heading", { name: "CS50x", exact: true })).toBeVisible();
  expect(accountRequests).toEqual([]);
});
