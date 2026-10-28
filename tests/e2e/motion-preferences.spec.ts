import { test, expect } from "@playwright/test";
test("quick navigation and learning stay silent even with an old enabled sound preference", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("gfgmiet:interface-sounds:v1", "true");
    Object.defineProperty(window, "audioStarts", { value: 0, writable: true });
    Object.defineProperty(window, "AudioContext", {
      value: class {
        constructor() {
          (window as unknown as { audioStarts: number }).audioStarts++;
          throw new Error("Interface audio must never initialize");
        }
      },
    });
  });
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", {
    name: "Go somewhere good",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  await expect
    .soft(dialog.getByRole("button", { name: /sounds/i }))
    .toHaveCount(0);
  expect.soft(
    await page.evaluate(
      () => (window as unknown as { audioStarts: number }).audioStarts,
    ),
  ).toBe(0);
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
  await page.goto("/roadmaps/dsa-foundations");
  await page
    .getByRole("checkbox", { name: "Complete Choose your language", exact: true })
    .check();
  await expect(
    page.getByText("1 of 10 milestones completed", { exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => (window as unknown as { audioStarts: number }).audioStarts,
    ),
  ).toBe(0);
});
test("reduced motion keeps essential content and navigation usable", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", message => {if(message.type()==="error")errors.push(message.text());});
  page.on("pageerror", error => errors.push(error.message));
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
  expect(errors).toEqual([]);
});
