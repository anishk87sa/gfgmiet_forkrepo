import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [360, 390, 768, 1280, 1440])
  test(`public pages fit a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/",
      "/events/geeks2code-2026",
      "/team",
      "/resources",
      "/courses",
      "/roadmaps",
      "/roadmaps/react-projects",
      "/leaderboard",
      "/join",
    ]) {
      await page.goto(path);
      const size = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        width: innerWidth,
      }));
      expect(size.scroll, `${path} overflows`).toBeLessThanOrEqual(
        size.width + 1,
      );
      await expect(page.locator("main")).toBeVisible();
    }
  });
test("mobile menu opens with keyboard and closes with Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator(".mobile-nav>summary");
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).not.toBeVisible();
});
test("reduced motion stops carousel and preserves visible content", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/team");
  expect(
    await page
      .locator(".team-belt")
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  await expect(
    page.getByRole("heading", { name: "Core team", exact: true }),
  ).toBeVisible();
});
test("public routes have no serious accessibility violations", async ({
  page,
}) => {
  for (const path of [
    "/",
    "/events/geeks2code-2026",
    "/team",
    "/resources",
    "/courses",
    "/roadmaps",
    "/roadmaps/react-projects",
    "/leaderboard",
    "/join",
    "/privacy",
  ]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      ),
      path,
    ).toEqual([]);
  }
});
test("public APIs do not leak identity data and cron rejects unauthenticated work", async ({
  request,
}) => {
  const result = await request.get("/api/leaderboard");
  expect(result.status()).toBe(200);
  const text = await result.text();
  expect(text).not.toMatch(
    /@miet\.ac\.in|member_id|reviewer_id|service_role|SUPABASE_SECRET/,
  );
  expect((await request.get("/api/cron/gfg")).status()).toBe(401);
});
test("homepage loads without console errors or failed local assets", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (
      r.url().startsWith(process.env.BASE_URL || "http://localhost:3100") &&
      r.status() >= 400
    )
      errors.push(`${r.status()} ${r.url()}`);
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});
test("mobile hero keeps its title and join action clear of the path preview", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const title = await page.getByRole("heading", { level: 1 }).boundingBox();
  const action = await page
    .locator(".hero-actions")
    .getByRole("link", { name: "Join with MIET email", exact: true })
    .boundingBox();
  const preview = await page.locator(".path-preview").boundingBox();
  expect(title!.y + title!.height).toBeLessThan(action!.y);
  expect(action!.y + action!.height).toBeLessThan(844);
  expect(preview!.y).toBeGreaterThan(action!.y + action!.height);
});
