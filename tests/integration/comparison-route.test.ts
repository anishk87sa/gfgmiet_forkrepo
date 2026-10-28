import { test, expect, vi, beforeEach } from "vitest";
const compare = vi.hoisted(() => vi.fn());
vi.mock("@/lib/leaderboard", () => ({ getPublicComparison: compare }));
import { GET } from "@/app/api/leaderboard/compare/route";
beforeEach(() => {compare.mockReset();});
test("comparison bounds handles and never discloses private membership", async () => {
  for (const h of ["", "a,b,c", "a,https://evil.example", "Valid,user"])
    expect(
      (
        await GET(
          new Request(
            "https://gfgmiet.vercel.app/api/leaderboard/compare?handles=" +
              encodeURIComponent(h),
          ),
        )
      ).status,
    ).toBe(400);
  expect(compare).not.toHaveBeenCalled();
  compare.mockResolvedValue([]);
  const r = await GET(
    new Request(
      "https://gfgmiet.vercel.app/api/leaderboard/compare?handles=student_one",
    ),
  );
  expect(r.headers.get("cache-control")).toBe("no-store");
  expect(await r.json()).toEqual({
    items: [],
    message: "Some selected profiles are not publicly available.",
  });
});
test("comparison outage is retryable without database details", async () => {
  compare.mockRejectedValue(new Error("private database"));
  const r = await GET(
    new Request(
      "https://gfgmiet.vercel.app/api/leaderboard/compare?handles=student_one",
    ),
  );
  expect(r.status).toBe(503);
  expect(await r.text()).not.toContain("private database");
});
