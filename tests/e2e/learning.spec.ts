import { test, expect } from "@playwright/test";
const testPublic = test.extend<{ accountRequests: string[] }>({
  accountRequests: async ({ page }, runTest) => {
    const requests: string[] = [];
    await page.route(/\/api\/(?:learning\/|member\/session)/, async (route) => {
      requests.push(new URL(route.request().url()).pathname);
      await route.abort();
    });
    await runTest(requests);
    expect(requests).toEqual([]);
  },
});
testPublic("catalog filters share URL state and browser bookmarks survive reload", async ({
  page,
  accountRequests,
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
  await expect(page.getByRole("status")).toContainText("Saved learning stays in this browser");
  expect(accountRequests).toEqual([]);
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
testPublic("browser milestones survive reload and a refused write keeps the saved value", async ({
  page,
  accountRequests,
}) => {
  await page.goto("/roadmaps/dsa-foundations");
  await expect(page.getByRole("status")).toContainText("Saved learning stays in this browser");
  expect(accountRequests).toEqual([]);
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
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
testPublic("existing browser bookmarks and progress stay available", async ({
  page,
  accountRequests,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("gfgmiet:cs50", "1");
    localStorage.setItem(
      "gfgmiet:learning:v1",
      JSON.stringify({ completedIds: ["dsa-foundations-arrays"], bookmarkIds: [] }),
    );
  });
  await page.goto("/courses?q=CS50x");
  await expect(page.getByRole("button", { name: "Unsave CS50x" })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/roadmaps/dsa-foundations");
  await expect(page.getByRole("checkbox", { name: /Start with arrays/ })).toBeChecked();
  expect(accountRequests).toEqual([]);
});
testPublic("unknown roadmap returns 404 and legacy resources keep query filters", async ({
  page,
  accountRequests,
}) => {
  expect((await page.goto("/roadmaps/no-such-roadmap"))?.status()).toBe(404);
  await page.goto("/resources?track=development&q=React");
  await expect(
    page.getByRole("heading", { name: "React Learn", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "GFG DSA tutorials", exact: true }),
  ).toHaveCount(0);
  await expect(page.getByRole("status")).toContainText("Saved learning stays in this browser");
  expect(accountRequests).toEqual([]);
});

test("account learning only imports browser saves after an explicit action", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "gfgmiet:learning:v1",
      JSON.stringify({ completedIds: [], bookmarkIds: ["cs50"] }),
    ),
  );
  await page.route("**/api/learning/state", (route) =>
    route.fulfill({
      json: { authenticated: true, state: { completedIds: [], bookmarkIds: [] } },
    }),
  );
  let imports = 0;
  await page.route("**/api/learning/import", (route) => {
    imports++;
    return route.fulfill({
      json: { authenticated: true, state: route.request().postDataJSON() },
    });
  });
  await page.goto("/preview/workspace?view=learning");
  const importButton = page.getByRole("button", { name: "Import this browser’s saved learning" });
  await expect(importButton).toBeEnabled();
  await expect(page.getByText("Import browser saves to see them in your account.")).toBeVisible();
  expect(imports).toBe(0);
  await importButton.click();
  await expect(page.getByRole("heading", { name: "CS50x", exact: true })).toBeVisible();
  expect(imports).toBe(1);
});
