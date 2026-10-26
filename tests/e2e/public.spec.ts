import { test, expect } from "@playwright/test";

test("visitors can understand and join the community", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Your next breakthrough starts at MIET.",
    }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("link", { name: "Join with MIET email", exact: true })
      .first(),
  ).toHaveAttribute("href", "/join");
  await expect(
    page.getByRole("link", { name: "Explore learning paths", exact: true }),
  ).toHaveAttribute("href", "/roadmaps");
});

test("essential community content works without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Your next breakthrough starts at MIET.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Events", exact: true }).first(),
  ).toHaveAttribute("href", "/events");
  await context.close();
});

test("hero paths show useful content and no fabricated student metrics", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Start with arrays", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Build", exact: true }).click();
  await expect(
    page.getByRole("heading", {
      name: "Build a campus event page",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Community", exact: true }).click();
  await expect(
    page
      .locator(".path-preview")
      .getByRole("heading", { name: "Geeks2Code 2026", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".path-preview")).not.toContainText("CODING SCORE");
});
