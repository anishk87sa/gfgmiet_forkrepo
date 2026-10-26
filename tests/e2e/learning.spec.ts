import { test, expect } from "@playwright/test";
const guest = {
  authenticated: false,
  state: { completedIds: [], bookmarkIds: [] },
};
test.beforeEach(async ({ page }) => {
  await page.route("**/api/learning/state", (r) => r.fulfill({ json: guest }));
});
test("catalog filters share URL state and guest bookmarks survive reload", async ({
  page,
}) => {
  await page.goto("/courses?track=dsa&q=CS50x&kind=course");
  await expect(
    page.getByRole("heading", {
      name: "CS50x",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "The Modern JavaScript Tutorial",
      exact: true,
    }),
  ).toHaveCount(0);
  await page
    .getByRole("button", {
      name: "Save CS50x",
      exact: true,
    })
    .click();
  await expect(page.getByRole("status")).toContainText("Saved in this browser");
  await page.reload();
  await expect(
    page.getByRole("button", {
      name: "Unsave CS50x",
      exact: true,
    }),
  ).toHaveAttribute("aria-pressed", "true");
});
test("guest milestone completion is self-reported and storage refusal is explained", async ({
  page,
}) => {
  await page.goto("/roadmaps/dsa-foundations");
  await page.getByRole("checkbox").first().check();
  await expect(
    page.getByText("1 of 10 milestones completed", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new Error("blocked");
    };
  });
  await page.reload();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  await page.getByRole("checkbox").first().click();
  await expect(page.getByRole("status")).toContainText(
    "Browser storage is unavailable",
  );
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
test("member progress uses confirmed API state, uncheck persists and failed save rolls back", async ({
  page,
}) => {
  let ids: string[] = [];
  await page.unroute("**/api/learning/state");
  await page.route("**/api/learning/state", (r) =>
    r.fulfill({
      json: {
        authenticated: true,
        state: { completedIds: ids, bookmarkIds: [] },
      },
    }),
  );
  await page.route("**/api/learning/progress", async (r) => {
    const b = r.request().postDataJSON();
    ids = b.completed ? [b.milestoneId] : [];
    await r.fulfill({
      json: {
        authenticated: true,
        state: { completedIds: ids, bookmarkIds: [] },
      },
    });
  });
  await page.goto("/roadmaps/dsa-foundations");
  await expect(
    page.getByRole("status"),
  ).toBeVisible();
  await page.getByRole("checkbox").first().check();
  await expect(page.getByRole("status")).toContainText("Saved to your account");
  await page.reload();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  await page.getByRole("checkbox").first().uncheck();
  await page.reload();
  await expect(page.getByRole("checkbox").first()).not.toBeChecked();
  await page.route("**/api/learning/progress", (r) =>
    r.fulfill({ status: 503, json: { message: "Try again later." } }),
  );
  await page.getByRole("checkbox").first().check();
  await expect(page.getByRole("status")).toContainText("Try again later");
  await expect(page.getByRole("checkbox").first()).not.toBeChecked();
});
test("browser import into an account requires explicit action", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "gfgmiet:learning:v1",
      JSON.stringify({
        completedIds: ["dsa-foundations-arrays"],
        bookmarkIds: ["cs50"],
      }),
    ),
  );
  await page.unroute("**/api/learning/state");
  await page.route("**/api/learning/state", (r) =>
    r.fulfill({
      json: {
        authenticated: true,
        state: { completedIds: [], bookmarkIds: [] },
      },
    }),
  );
  let imported = false;
  await page.route("**/api/learning/import", async (r) => {
    imported = true;
    await r.fulfill({
      json: { authenticated: true, state: r.request().postDataJSON() },
    });
  });
  await page.goto("/roadmaps/dsa-foundations");
  await expect(
    page.getByRole("checkbox", { name: /Start with arrays/ }),
  ).not.toBeChecked();
  expect(imported).toBe(false);
  await page
    .getByRole("button", {
      name: "Import this browser’s saved learning",
      exact: true,
    })
    .click();
  await expect(page.getByRole("status")).toContainText("Saved to your account");
  expect(imported).toBe(true);
});
test("unknown roadmap returns 404 and legacy resources keep query filters", async ({
  page,
}) => {
  expect((await page.goto("/roadmaps/no-such-roadmap"))?.status()).toBe(404);
  await page.goto("/resources?track=development&q=React");
  await expect(
    page.getByRole("heading", { name: "React Learn", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "GFG DSA tutorials", exact: true }),
  ).toHaveCount(0);
});
