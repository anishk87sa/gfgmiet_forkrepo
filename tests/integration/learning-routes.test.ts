import { beforeEach, test, expect, vi } from "vitest";
const m = vi.hoisted(() => ({
  member: vi.fn(),
  progress: vi.fn(),
  bookmarks: vi.fn(),
  import: vi.fn(),
  state: vi.fn(),
}));
vi.mock("@/lib/auth/member", () => ({ getMember: m.member }));
vi.mock("@/lib/learning/store", () => ({
  saveLearningProgress: m.progress,
  saveLearningBookmark: m.bookmarks,
  importLearningState: m.import,
  getLearningState: m.state,
}));
vi.mock("@/lib/config", () => ({
  siteUrl: () => "https://gfgmiet.vercel.app",
}));
import { POST as progress } from "@/app/api/learning/progress/route";
import { POST as bookmarks } from "@/app/api/learning/bookmarks/route";
import { POST as importState } from "@/app/api/learning/import/route";
import { GET } from "@/app/api/learning/state/route";
const empty = { completedIds: [], bookmarkIds: [] };
const req = (body: unknown, origin = "https://gfgmiet.vercel.app") =>
  new Request("https://gfgmiet.vercel.app/api/learning/progress", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
beforeEach(() => {
  vi.clearAllMocks();
  m.member.mockResolvedValue({ id: "owner" });
  for (const fn of [m.progress, m.bookmarks, m.import, m.state])
    fn.mockResolvedValue(empty);
});
test("learning mutations require membership and same origin", async () => {
  expect((await progress(req({}, "https://evil.example"))).status).toBe(403);
  expect(m.member).not.toHaveBeenCalled();
  m.member.mockResolvedValue(null);
  expect((await bookmarks(req({}))).status).toBe(401);
  expect(m.bookmarks).not.toHaveBeenCalled();
});
test("published IDs, strict booleans, bounded bodies and session ownership are enforced", async () => {
  for (const body of [
    { milestoneId: "unknown", completed: true },
    { milestoneId: "dsa-foundations-arrays", completed: "true" },
    {
      milestoneId: "dsa-foundations-arrays",
      completed: true,
      memberId: "victim",
    },
    { milestoneId: "x".repeat(18000), completed: true },
  ])
    expect((await progress(req(body))).status).toBe(400);
  const r = await progress(
    req({ milestoneId: "dsa-foundations-arrays", completed: false }),
  );
  expect(r.status).toBe(200);
  expect(r.headers.get("cache-control")).toBe("private, no-store");
  expect(m.progress).toHaveBeenCalledWith(
    "owner",
    "dsa-foundations-arrays",
    false,
  );
  expect(await r.json()).toMatchObject({ authenticated: true, state: empty });
});
test("imports deduplicate only published values and reject over-cap or unknown entries", async () => {
  expect(
    (
      await importState(
        req({
          completedIds: Array(129).fill("dsa-foundations-arrays"),
          bookmarkIds: [],
        }),
      )
    ).status,
  ).toBe(400);
  expect(
    (await importState(req({ completedIds: [], bookmarkIds: ["retired"] })))
      .status,
  ).toBe(400);
  expect(
    (
      await importState(
        req({
          completedIds: ["dsa-foundations-arrays", "dsa-foundations-arrays"],
          bookmarkIds: ["cs50"],
        }),
      )
    ).status,
  ).toBe(200);
  expect(m.import).toHaveBeenCalledWith("owner", {
    completedIds: ["dsa-foundations-arrays"],
    bookmarkIds: ["cs50"],
  });
});
test("guest state stays empty, members read their own state and failures are private safe responses", async () => {
  m.member.mockResolvedValue(null);
  expect(await (await GET()).json()).toEqual({
    authenticated: false,
    state: empty,
  });
  expect(m.state).not.toHaveBeenCalled();
  m.member.mockResolvedValue({ id: "another-owner" });
  expect((await GET()).status).toBe(200);
  expect(m.state).toHaveBeenCalledWith("another-owner");
  m.member.mockRejectedValue(new Error("secret"));
  const r = await GET();
  expect(r.status).toBe(503);
  expect(await r.text()).not.toContain("secret");
  expect((await progress(req({}))).status).toBe(503);
});
