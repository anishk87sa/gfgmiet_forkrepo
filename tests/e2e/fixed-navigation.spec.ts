import { expect, test } from "@playwright/test";

test("fixed desktop navigation keeps page anchors below the header", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  const header = page.getByRole("banner");
  const nav = header.getByRole("navigation", { name: "Main navigation" });
  await expect(header).toHaveCSS("position", "fixed");
  await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect.poll(async () => {
    const about = await page.locator("#about").boundingBox();
    const bounds = await header.boundingBox();
    return !!about && !!bounds && bounds.y === 0 && about.y >= bounds.height;
  }).toBe(true);
  await nav.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByRole("link", { name: "gfg.campus.body.miet@gmail.com" })).toBeInViewport();
});

test("the mobile menu exposes learning links and Escape returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/events");
  const trigger = page.getByRole("banner").getByLabel("Open navigation");
  await trigger.focus();
  await trigger.press("Enter");
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  for (const label of ["Courses", "Roadmaps", "Resources", "Saved learning"]) {
    await expect(menu.getByRole("link", { name: label, exact: true })).toBeVisible();
  }
  await menu.getByRole("link", { name: "Courses", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).not.toBeVisible();
  await expect(trigger).toBeFocused();
});
