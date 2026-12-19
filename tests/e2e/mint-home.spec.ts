import { expect, test } from "@playwright/test";

test("the Mint home centers its title and links to public events and results", async ({ page }) => {
  for (const width of [390, 1200]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const title = page.getByRole("heading", { name: "GeeksforGeeks Campus Body MIET", level: 1 });
    await expect(title).toBeVisible();
    await expect(title).toHaveCSS("text-align", "center");
    const content = page.locator(".mint-hero");
    await expect(content.getByRole("link", { name: "Explore events" })).toHaveAttribute("href", "/events");
    const results = page.getByRole("link", { name: "View results", exact: true });
    await expect(results).toHaveAttribute("href", "/events/geeks2code-2026#results");
    expect(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
  }
});

test("the Mint hero respects the reduced motion preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const copy = page.locator(".mint-hero-copy");
  await expect(copy).toHaveCSS("animation-name", "none");
  await expect(copy.getByRole("heading", { level: 1 })).toBeVisible();
});
