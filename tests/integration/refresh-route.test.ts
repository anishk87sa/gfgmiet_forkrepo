import { test, expect, vi, beforeEach } from "vitest";
const mocks = vi.hoisted(() => ({ getMember: vi.fn(), refresh: vi.fn() }));
vi.mock("@/lib/auth/member", () => ({ getMember: mocks.getMember }));
vi.mock("@/lib/gfg/store", () => ({ refreshMember: mocks.refresh }));
vi.mock("@/lib/config", () => ({
  siteUrl: () => "https://gfgmiet.vercel.app",
}));
vi.mock("next/cache", () => ({ revalidateTag: vi.fn() }));
import { POST } from "@/app/api/gfg/refresh/route";
beforeEach(() => {
  vi.clearAllMocks();
  mocks.getMember.mockResolvedValue({ id: "member" });
});
const req = (origin = "https://gfgmiet.vercel.app") =>
  new Request("https://gfgmiet.vercel.app/api/gfg/refresh", {
    method: "POST",
    headers: { origin, accept: "application/json" },
  });
test("refresh requires a same-origin active member", async () => {
  expect((await POST(req("https://attacker.example"))).status).toBe(403);
  expect(mocks.getMember).not.toHaveBeenCalled();
  mocks.getMember.mockResolvedValue(null);
  expect((await POST(req())).status).toBe(401);
  expect(mocks.refresh).not.toHaveBeenCalled();
});
test.each([
  ["updated", 200],
  ["cooldown", 429],
  ["unavailable", 503],
  ["blocked", 503],
] as const)(
  "refresh %s has a private explicit outcome",
  async (status, code) => {
    mocks.refresh.mockResolvedValue({
      status,
      lastSyncedAt: null,
      nextAllowedAt: "2099-01-01T00:00:00Z",
      message: "Test outcome",
    });
    const r = await POST(req());
    expect(r.status).toBe(code);
    expect(r.headers.get("cache-control")).toBe("private, no-store");
    expect((await r.json()).status).toBe(status);
    if (code === 429)
      expect(Number(r.headers.get("retry-after"))).toBeGreaterThan(0);
  },
);
test("profile form refresh returns to the profile instead of the dashboard", async () => {
  mocks.refresh.mockResolvedValue({ status: "updated", message: "Ready" });
  const r = await POST(
    new Request("https://gfgmiet.vercel.app/api/gfg/refresh", {
      method: "POST",
      headers: { origin: "https://gfgmiet.vercel.app" },
      body: new URLSearchParams({ returnTo: "/profile" }),
    }),
  );
  expect(new URL(r.headers.get("location")!).pathname).toBe("/profile");
});

test("membership outage is not misreported as an authorization failure",async()=>{mocks.getMember.mockRejectedValue(new Error("backend detail"));expect((await POST(req())).status).toBe(503);});
