import { test, expect } from "vitest";
test("the curated catalog and four actionable roadmaps have valid stable references", async () => {
  const c = await import("@/content/learning").catch(() => null),
    r = await import("@/content/roadmaps").catch(() => null);
  expect(c?.learningItems).toBeDefined();
  expect(r?.roadmaps).toBeDefined();
  if (!c || !r) return;
  const ids = c.learningItems.map((x) => x.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids.length).toBeLessThanOrEqual(100);
  expect(
    c.learningItems.filter((x) => x.kind === "course").length,
  ).toBeGreaterThanOrEqual(3);
  for (const x of c.learningItems) {
    expect(new URL(x.url).protocol).toBe("https:");
    expect(Number.isNaN(Date.parse(x.reviewedAt))).toBe(false);
    expect(x.accessNote.length).toBeGreaterThan(10);
  }
  expect(r.roadmaps.map((x) => x.slug)).toEqual([
    "dsa-foundations",
    "dsa-interview",
    "web-foundations",
    "react-projects",
  ]);
  const milestones = r.roadmaps.flatMap((x) => x.milestones);
  expect(new Set(milestones.map((x) => x.id)).size).toBe(milestones.length);
  expect(milestones.length).toBeLessThanOrEqual(128);
  for (const path of r.roadmaps) {
    expect(path.milestones.length).toBeGreaterThanOrEqual(8);
    expect(path.milestones.length).toBeLessThanOrEqual(12);
    for (const m of path.milestones) {
      expect(m.goal.length).toBeGreaterThan(15);
      expect(m.checklist.length).toBeGreaterThan(0);
      expect(m.resourceIds.length).toBeGreaterThan(0);
      for (const id of m.resourceIds) expect(ids).toContain(id);
    }
  }
});
