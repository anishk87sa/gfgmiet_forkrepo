import { test, expect } from "@playwright/test";
test("rank ties, comparison cap, fresh visibility and keyboard dismissal", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  await page.goto("/preview/leaderboard");
  await expect(
    page.getByText("Equal coding scores share a rank.", { exact: false }),
  ).toBeVisible();
  const checks = page.getByRole("checkbox");
  await checks.nth(0).check();
  await checks.nth(1).check();
  await expect(checks.nth(2)).toBeDisabled();
  let reads = 0;
  await page.route("**/api/leaderboard/compare?*", async (r) => {
    reads++;
    await r.fulfill({
      json: {
        items: [],
        message: "Some selected profiles are not publicly available.",
      },
    });
  });
  await page
    .getByRole("button", { name: "Compare 2 students", exact: true })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Compare public profiles", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Some selected profiles are not publicly available.", {
      exact: true,
    }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: "Compare 2 students", exact: true }),
  ).toBeFocused();
  await page
    .getByRole("button", { name: "Compare 2 students", exact: true })
    .click();
  await expect.poll(() => reads).toBe(2);
});
test("solved mode retains shared global ranks and source labels", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  await page.goto("/preview/leaderboard?order=solved");
  await expect(
    page.getByText("Equal solved counts share a rank.", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("cell", { name: "#3", exact: true })).toHaveCount(
    1,
  );
  await expect(
    page.getByText("Verified import", { exact: true }).first(),
  ).toBeVisible();
  await expect(page.getByText(/Oldest displayed snapshot/)).toBeVisible();
});

test("comparison selections can be cleared before choosing other profiles",async({page})=>{
 test.skip(!!process.env.BASE_URL);await page.goto("/preview/leaderboard");
 const checks=page.getByRole("checkbox");await checks.nth(0).check();await checks.nth(1).check();
 await expect(checks.nth(2)).toBeDisabled();
 await page.getByRole("button",{name:"Clear selection",exact:true}).click();
 await expect(checks.nth(2)).toBeEnabled();await expect(checks.nth(0)).not.toBeChecked();
 await expect(page.getByRole("button",{name:"Compare 0 students",exact:true})).toBeDisabled();
});
