import { test, expect } from "@playwright/test";

test("the event archive links to results on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/events");
  await expect(page.getByRole("heading", { name: "Events", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "View event and results" }).click();
  await expect(page).toHaveURL(/\/events\/geeks2code-2026$/);
  await expect(page.getByRole("heading", { name: "Geeks2Code 2026", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "View results", exact: true }).click();
  await expect(page).toHaveURL(/#results$/);
  await expect(page.getByRole("heading", { name: "Winning teams", exact: true })).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
});
test("completed event contains confirmed participation and tied winners", async ({
  page,
}) => {
  await page.goto("/events/geeks2code-2026");
  for (const fact of [
    "2,250",
    "731",
    "Runtime Rebel",
    "Cincinnati kids",
    "TBD",
    "Xenonites404",
  ])
    await expect(page.getByText(fact, { exact: true }).first()).toBeVisible();
  await expect(
    page.getByText("Registration closed", { exact: true }),
  ).toBeVisible();
});
test("team has independent accessible core and volunteer rows", async ({
  page,
}) => {
  await page.goto("/team");
  await expect(
    page.getByRole("heading", { name: "Core team", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Volunteers", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Pause core team" }).click();
  await expect(
    page.getByRole("button", { name: "Resume core team" }),
  ).toBeVisible();
});
test("resources can be filtered to development", async ({ page }) => {
  await page.goto("/resources");
  await page
    .getByRole("combobox", { name: "Track", exact: true })
    .selectOption("development");
  await page
    .getByRole("button", { name: "Apply filters", exact: true })
    .click();
  await expect(page).toHaveURL(/track=development/);
  await expect(
    page.getByRole("heading", { name: "MDN Web Docs", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "GFG DSA tutorials", exact: true }),
  ).toHaveCount(0);
});
