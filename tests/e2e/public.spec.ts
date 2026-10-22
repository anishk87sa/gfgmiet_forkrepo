import { test, expect } from "@playwright/test";

test("visitors can understand and join the community", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Your campus. Your coding community." }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("link", { name: "Join with MIET email", exact: true })
      .first(),
  ).toHaveAttribute("href", "/join");
  await page
    .getByRole("link", { name: "Explore the community", exact: true })
    .click();
  await expect(page.locator("#about")).toBeInViewport();
});

test("essential community content works without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Your campus. Your coding community." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Events", exact: true }).first(),
  ).toHaveAttribute("href", "/events");
  await context.close();
});
