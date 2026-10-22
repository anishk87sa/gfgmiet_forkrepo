import { test, expect } from "vitest";
import { progressSummary } from "@/lib/progress";
const history = [
  { day: "2026-10-01", score: 100, solved: 20 },
  { day: "2026-10-22", score: 200, solved: 50 },
  { day: "2026-10-23", score: 210, solved: 52 },
];
test("progress uses actual snapshots inside the selected period", () => {
  const result = progressSummary(history, 7, "2026-10-23");
  expect(result.scoreGain).toBe(10);
  expect(result.solvedGain).toBe(2);
  expect(result.trackedDays).toBe(2);
  expect(result.points).toHaveLength(7);
  expect(result.points[0].score).toBeNull();
  expect(result.points.at(-1)?.solved).toBe(52);
});
test("a single sync never invents improvement or missing daily activity", () => {
  const result = progressSummary([history[2]], 30, "2026-10-23");
  expect(result.scoreGain).toBeNull();
  expect(result.solvedGain).toBeNull();
  expect(result.points.filter((p) => p.score !== null)).toHaveLength(1);
});
test("thirty-day history includes the correct older baseline", () => {
  expect(progressSummary(history, 30, "2026-10-23").scoreGain).toBe(110);
  expect(progressSummary(history, 30, "2026-10-23").solvedGain).toBe(32);
});
