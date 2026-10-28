import { test, expect } from "@playwright/test";
test("student workspace has working progress controls and profile navigation", async ({
  page,
}) => {
  test.skip(
    !!process.env.BASE_URL,
    "Development-only visual fixture must not exist in production",
  );
  await page.goto("/preview/workspace");
  await expect(
    page.getByRole("heading", { name: "Your progress, in focus." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Last 7 days", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Last 7 days", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "View profile", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Demo student", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Illustrative preview · sample data", { exact: true }),
  ).toBeVisible();
});
test("GFG connection drawer is accessible and returns keyboard focus", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  await page.goto("/preview/workspace");
  const trigger = page.getByRole("button", {
    name: "Manage GFG connection",
    exact: true,
  });
  await trigger.click();
  await expect(
    page.getByRole("dialog", { name: "Your GFG connection" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
test("personal profile stays private when signed out", async ({ page }) => {
  await page.goto("/profile");
  await expect(page).toHaveURL(/\/sign-in/);
});
test("landing page workspace preview opens and closes without autoplay popups", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: /Preview the workspace/ }).click();
  await expect(
    page.getByRole("dialog", { name: "Your coding workspace" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("workspace supports small screens and accessible dialogs", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  const { default: AxeBuilder } = await import("@axe-core/playwright");
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/preview/workspace");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.filter((v) =>
        ["serious", "critical"].includes(v.impact || ""),
      ),
    ).toEqual([]);
  }
  await page
    .getByRole("button", { name: "Workspace help", exact: true })
    .click();
  await expect(page.locator(".app-dialog[open] .dialog-body")).toHaveCSS(
    "opacity",
    "1",
  );
  const result = await new AxeBuilder({ page }).analyze();
  expect(
    result.violations.filter((v) =>
      ["serious", "critical"].includes(v.impact || ""),
    ),
  ).toEqual([]);
});

test("an unlinked student sees honest empty progress", async ({ page }) => {
  test.skip(!!process.env.BASE_URL);
  await page.goto("/preview/workspace?state=empty");
  await expect(
    page.getByRole("button", { name: "Connect GFG", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Your next sync starts the story.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Your next solved problem belongs here.",
    }),
  ).toBeVisible();
  await expect(page.locator(".stat-number").first()).toHaveText("—");
});

test("pending and rejected links never appear verified or connected", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  for (const [state, label] of [
    ["pending", "GFG review pending"],
    ["rejected", "GFG review not approved"],
  ]) {
    await page.goto(`/preview/workspace?state=${state}`);
    await expect(
      page.getByRole("button", { name: label, exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "GFG connected", exact: true }),
    ).toHaveCount(0);
  }
});

test("profile problem search keeps the student on their profile", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  await page.goto("/preview/workspace?view=profile");
  await page
    .getByRole("textbox", { name: "Search solved problems" })
    .fill("Two Sum");
  await page.getByRole("button", { name: "Search solved problems" }).click();
  await expect(page).toHaveURL(/view=profile/);
  await expect(
    page.getByRole("heading", { name: "Demo student", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Two Sum", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Merge K Sorted Lists", exact: true }),
  ).toHaveCount(0);
});

test("organizer queue is discoverable only inside organizer workspaces", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  await page.goto("/preview/workspace?state=admin");
  await expect(
    page.getByRole("link", { name: "Organizer queue", exact: true }),
  ).toBeVisible();
  await page.goto("/preview/workspace");
  await expect(
    page.getByRole("link", { name: "Organizer queue", exact: true }),
  ).toHaveCount(0);
});

test("production never serves the sample student workspace", async ({
  request,
}) => {
  test.skip(
    !process.env.BASE_URL,
    "Verify against a production build or hosted site",
  );
  for (const path of ["/preview/workspace", "/preview/leaderboard"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
    expect(await response.text()).not.toMatch(/demo_student|sample_one/);
  }
});

test("workspace offers truthful rank and learning cards with accessible saved values", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  await page.goto("/preview/workspace");
  await expect(page.getByText("CAMPUS RANK", { exact: true })).toBeVisible();
  await expect(
    page.getByText("LEARNING PROGRESS", { exact: true }),
  ).toBeVisible();
  await page.getByText("View saved values", { exact: true }).click();
  await expect(
    page.getByRole("table", { name: "Daily saved snapshots in UTC" }),
  ).toBeVisible();
});
