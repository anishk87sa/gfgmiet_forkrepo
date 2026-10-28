import { test, expect } from "@playwright/test";
test("reviewed import UI submits only with consent and labels pending data", async ({
  page,
}) => {
  test.skip(!!process.env.BASE_URL);
  let calls = 0;
  await page.route("**/api/gfg/import", async (route) => {
    calls++;
    const body = route.request().postDataJSON();
    expect(body.consent).toBe(true);
    expect(body.snapshot.username).toBe("demo_student");
    await route.fulfill({
      status: 202,
      contentType: "application/json",
      body: JSON.stringify({
        status: "pending",
        message: "Import submitted for organizer review.",
      }),
    });
  });
  await page.goto("/preview/workspace?view=import");
  await page
    .getByLabel("Prepared snapshot JSON", { exact: false })
    .setInputFiles({
      name: "prepared-snapshot.json",
      mimeType: "application/json",
      buffer: Buffer.from(
        JSON.stringify({
          username: "demo_student",
          score: 0,
          solved: 0,
          problems: [],
        }),
      ),
    });
  await page.getByRole("checkbox", { name: /I allow organizers/ }).check();
  await page
    .getByRole("button", { name: "Submit for review", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("organizer review");
  expect(calls).toBe(1);
});
