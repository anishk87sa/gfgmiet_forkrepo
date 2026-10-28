import { test, expect } from "vitest";
import type { Roadmap } from "@/lib/learning/types";
const roadmap = {
  slug: "test",
  title: "Test",
  summary: "Test",
  prerequisites: [],
  track: "dsa",
  level: "beginner",
  milestones: ["one", "two", "three"].map((id) => ({
    id,
    title: id,
    goal: "A goal",
    resourceIds: [],
    checklist: [],
  })),
} as Roadmap;
test("roadmap completion ignores duplicate and retired ids and picks a real next step", async () => {
  const m = await import("@/lib/learning/progress").catch(() => null);
  expect(m?.summarizeRoadmap(roadmap, ["one", "one", "retired"])).toEqual({
    completed: 1,
    total: 3,
    percent: 33,
    nextMilestoneId: "two",
  });
  expect(m?.summarizeRoadmap(roadmap, ["one", "two", "three"])).toEqual({
    completed: 3,
    total: 3,
    percent: 100,
    nextMilestoneId: null,
  });
});
