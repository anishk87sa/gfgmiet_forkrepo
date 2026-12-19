import { beforeEach, expect, test, vi } from "vitest";
import { GET as session } from "@/app/api/member/session/route";

const { getMember } = vi.hoisted(() => ({ getMember: vi.fn() }));
vi.mock("@/lib/auth/member", () => ({ getMember }));

beforeEach(() => {
  getMember.mockReset();
  getMember.mockResolvedValue({ id: "private-unit-id", active: true });
});

test("public navigation exposes only the authenticated boolean with no-store", async () => {
  const response = await session();
  expect(await response.json()).toEqual({ authenticated: true });
  expect(response.headers.get("cache-control")).toBe("private, no-store");
});

test("temporary account failures return 503 without a false guest or raw diagnostic", async () => {
  getMember.mockRejectedValue(new Error("private unit diagnostic"));
  const response = await session();
  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({ message: "Account status is temporarily unavailable." });
});
