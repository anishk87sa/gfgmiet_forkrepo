import { test, expect, type Route } from "@playwright/test";
const state = (completedIds: string[]) => ({
  authenticated: true,
  state: { completedIds, bookmarkIds: [] },
});
const flush = async (page: import("@playwright/test").Page) =>
  page.evaluate(
    () =>
      new Promise<void>((r) =>
        requestAnimationFrame(() => requestAnimationFrame(() => r())),
      ),
  );
test("late comparison response cannot restore a profile removed by a newer public read", async ({
  page,
}) => {
  let first: Route | undefined,
    reads = 0;
  await page.route("**/api/leaderboard/compare?*", async (r) => {
    reads++;
    if (reads === 1) first = r;
    else
      await r.fulfill({
        json: {
          items: [],
          message: "Some selected profiles are not publicly available.",
        },
      });
  });
  await page.goto("/preview/leaderboard");
  await page.getByRole("checkbox").first().check();
  await page
    .getByRole("button", { name: "Compare 1 student", exact: true })
    .click();
  await expect.poll(() => reads).toBe(1);
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  const dialog = page.getByRole("dialog", { name: "Compare public profiles" });
  await expect(dialog.getByRole("status")).toContainText(
    "Some selected profiles",
  );
  await first!.fulfill({
    json: {
      items: [
        {
          username: "sample_one",
          display_name: "No longer public",
          score: 100,
          solved: 40,
          score_rank: 1,
          solved_rank: 1,
          updated_at: "2026-10-20T12:00:00Z",
        },
      ],
      message: "",
    },
  });
  await flush(page);
  await expect(
    dialog.getByRole("heading", { name: "No longer public", exact: true }),
  ).toHaveCount(0);
  await expect(dialog.getByRole("status")).toContainText(
    "Some selected profiles",
  );
});
test("obsolete failed learning read does not erase a newer successful read", async ({
  page,
}) => {
  let held: Route | undefined,
    phase = 0;
  await page.route("**/api/learning/state", async (r) => {
    if (phase === 1) held = r;
    else await r.fulfill({ json: state(["dsa-foundations-language"]) });
  });
  await page.goto("/roadmaps/dsa-foundations");
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  phase = 1;
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  await expect.poll(() => !!held).toBe(true);
  phase = 2;
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  await expect(page.getByRole("checkbox").first()).toBeEnabled();
  await held!.fulfill({
    status: 503,
    json: { message: "Earlier request failed." },
  });
  await flush(page);
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  await expect(page.getByRole("checkbox").first()).toBeEnabled();
});
for (const fail of [false, true])
  test(`account change during a ${fail ? "failed" : "successful"} save requires fresh current-session state`, async ({
    page,
  }) => {
    let switched = false,
      afterSwitchReads = 0,
      pending: Route | undefined;
    await page.route("**/api/learning/state", (r) => {
      if (switched) afterSwitchReads++;
      return r.fulfill({
        json: state(
          switched
            ? ["dsa-foundations-complexity"]
            : ["dsa-foundations-language"],
        ),
      });
    });
    await page.route("**/api/learning/progress", (r) => {
      pending = r;
    });
    await page.goto("/roadmaps/dsa-foundations");
    await expect(page.getByRole("checkbox").first()).toBeChecked();
    await page.getByRole("checkbox").nth(2).check();
    await expect.poll(() => !!pending).toBe(true);
    switched = true;
    await page.evaluate(() =>
      document.dispatchEvent(new Event("visibilitychange")),
    );
    await pending!.fulfill(
      fail
        ? { status: 503, json: { message: "Old account write failed." } }
        : {
            json: state(["dsa-foundations-language", "dsa-foundations-arrays"]),
          },
    );
    await expect.poll(() => afterSwitchReads).toBeGreaterThan(0);
    await expect(page.getByRole("checkbox").nth(1)).toBeChecked();
    await expect(page.getByRole("checkbox").first()).not.toBeChecked();
    await expect(page.getByRole("checkbox").nth(2)).not.toBeChecked();
    await expect(page.getByRole("checkbox").first()).toBeEnabled();
  });
test("unavailable learning never presents confirmed zero progress", async ({
  page,
}) => {
  await page.route("**/api/learning/state", (r) =>
    r.fulfill({ status: 503, json: { message: "Unavailable" } }),
  );
  await page.goto("/roadmaps/dsa-foundations");
  await expect(page.getByRole("status")).toContainText("unavailable");
  await expect(
    page.getByText("0 of 10 milestones completed", { exact: true }),
  ).toHaveCount(0);
  await expect(page.getByRole("progressbar")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Choose your language", exact: true }),
  ).toBeVisible();
});

test("continue learning has no invented percentage or next step during an outage", async ({
  page,
}) => {
  await page.route("**/api/learning/state", (r) =>
    r.fulfill({ status: 503, json: { message: "Unavailable" } }),
  );
  await page.goto("/preview/workspace?view=learning");
  await expect(page.getByRole("status")).toContainText("unavailable");
  await expect(page.getByRole("progressbar")).toHaveCount(0);
  await expect(
    page.getByText("0/10 milestones � 0%", { exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Explore the roadmap", exact: true }),
  ).toHaveCount(4);
});
