import { test, expect } from "@playwright/test";
test("quick navigation is keyboard accessible, avoids text fields and sound starts off", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", {
    name: "Go somewhere good",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  const sounds = dialog.getByRole("button", {
    name: "Interface sounds",
    exact: true,
  });
  await expect(sounds).toHaveAttribute("aria-pressed", "false");
  await sounds.click();
  await expect(sounds).toHaveAttribute("aria-pressed", "true");
  await sounds.click();
  await expect(sounds).toHaveAttribute("aria-pressed", "false");
  await dialog
    .getByRole("textbox", { name: "Find a page or learning path", exact: true })
    .fill("React");
  await expect(
    dialog.getByRole("link", { name: "React projects", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page
    .getByRole("button", { name: "Open quick navigation", exact: true })
    .click();
  await dialog.getByRole("textbox").focus();
  await page.keyboard.press("Control+k");
  await expect(dialog).toBeVisible();
});
test("reduced motion keeps essential content and navigation usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page
    .getByRole("button", { name: "Open quick navigation", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Open quick navigation", exact: true }),
  ).toBeFocused();
});
