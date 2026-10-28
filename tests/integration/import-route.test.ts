import { beforeEach, test, expect, vi } from "vitest";
const mocks = vi.hoisted(() => ({ member: vi.fn(), submit: vi.fn() }));
vi.mock("@/lib/auth/member", () => ({ getMember: mocks.member }));
vi.mock("@/lib/gfg/imports", () => ({ submitImport: mocks.submit }));
vi.mock("@/lib/config", () => ({
  siteUrl: () => "https://gfgmiet.vercel.app",
}));
import { POST } from "@/app/api/gfg/import/route";
beforeEach(() => {
  vi.clearAllMocks();
  mocks.member.mockResolvedValue({ id: "session-owner", is_admin: false });
  mocks.submit.mockResolvedValue({ id: "candidate", status: "pending" });
});
const request = (body: unknown, origin = "https://gfgmiet.vercel.app") =>
  new Request("https://gfgmiet.vercel.app/api/gfg/import", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
test("imports require same-origin membership and explicit review consent", async () => {
  expect((await POST(request({}, "https://evil.example"))).status).toBe(403);
  expect(mocks.member).not.toHaveBeenCalled();
  mocks.member.mockResolvedValue(null);
  expect((await POST(request({}))).status).toBe(401);
  mocks.member.mockResolvedValue({ id: "owner" });
  expect((await POST(request({ snapshot: {}, consent: false }))).status).toBe(
    422,
  );
  expect(mocks.submit).not.toHaveBeenCalled();
});
test("the import owner is derived from the session and arbitrary request owner fields are rejected", async () => {
  expect(
    (await POST(request({ snapshot: {}, consent: true, memberId: "victim" })))
      .status,
  ).toBe(422);
  const r = await POST(
    request({ snapshot: { username: "student" }, consent: true }),
  );
  expect(r.status).toBe(202);
  expect(r.headers.get("cache-control")).toBe("private, no-store");
  expect(mocks.submit).toHaveBeenCalledWith(
    { id: "session-owner", is_admin: false },
    { username: "student" },
  );
});

test("membership service failure returns a safe retryable JSON response",async()=>{mocks.member.mockRejectedValue(new Error("database private details"));const response=await POST(request({snapshot:{},consent:true}));expect(response.status).toBe(503);expect(await response.text()).not.toContain("private details");});
