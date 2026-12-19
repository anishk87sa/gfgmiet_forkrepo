import { expect, test } from "@playwright/test";

test("public pages run independently of the retired backend routes", async ({ request }) => {
  const retiredJob = await request.get("/api/cron/gfg", { maxRedirects: 0 });
  expect(retiredJob.status()).toBe(404);

  for (const path of [
    "/",
    "/courses?q=CS50x",
    "/resources",
    "/roadmaps/dsa-foundations",
    "/learning",
    "/events",
    "/events/geeks2code-2026",
    "/team",
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
  }
});
