import { test, expect } from "vitest";
import { parseGfgSnapshot } from "@/lib/gfg/parse";
const profile = { data: { score: 12, total_problems_solved: 2 } };
const submissions = {
  status: "success",
  result: {
    Easy: { one: { slug: "two-sum", pname: "Two Sum" } },
    Medium: { two: { slug: "reverse-list", pname: "Reverse a List" } },
  },
};
test("public GFG payload becomes validated metrics and solved problems", () => {
  const p = parseGfgSnapshot("student", profile, submissions);
  expect(p.score).toBe(12);
  expect(p.problems.map((x) => x.slug)).toEqual(["two-sum", "reverse-list"]);
  expect(p.difficulty).toEqual({
    School: 0,
    Basic: 0,
    Easy: 1,
    Medium: 1,
    Hard: 0,
  });
  expect(p.complete).toBe(true);
});
test("incomplete lists are identified without inventing history", () => {
  expect(
    parseGfgSnapshot(
      "student",
      { data: { score: "12", total_problems_solved: 3 } },
      submissions,
    ).complete,
  ).toBe(false);
});
test("negative metrics, unknown schema and oversized problem sets fail", () => {
  expect(() =>
    parseGfgSnapshot(
      "student",
      { data: { score: -1, total_problems_solved: 2 } },
      submissions,
    ),
  ).toThrow();
  expect(() => parseGfgSnapshot("student", {}, {})).toThrow();
  expect(() =>
    parseGfgSnapshot("student", profile, {
      result: { Easy: { one: { slug: "bad?url=1", pname: "Bad" } } },
    }),
  ).toThrow();
});
