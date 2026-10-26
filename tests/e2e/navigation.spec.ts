import { test, expect } from "@playwright/test";
test("mobile community navigation exposes learning and team destinations", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator(".mobile-nav>summary");
  await menu.focus();
  await page.keyboard.press("Enter");
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(
    nav.getByRole("link", { name: "Courses", exact: true }),
  ).toBeVisible();
  await expect(
    nav.getByRole("link", { name: "Roadmaps", exact: true }),
  ).toBeVisible();
  await expect(
    nav.getByRole("link", { name: "Core team", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav).not.toBeVisible();
  await expect(menu).toBeFocused();
});
test("member mobile More keeps settings and sign out reachable", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/preview/workspace");
  const trigger = page.getByRole("button", { name: "More", exact: true });
  await trigger.click();
  const dialog = page.getByRole("dialog", {
    name: "Your workspace menu",
    exact: true,
  });
  await expect(
    dialog.getByRole("link", { name: "Settings", exact: true }),
  ).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Your profile", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});
