import { test, expect, vi, beforeEach, afterEach } from "vitest";
const m = vi.hoisted(() => ({
  server: vi.fn(),
  admin: vi.fn(),
  user: vi.fn(),
  read: vi.fn(),
  lookup: vi.fn(),
  insert: vi.fn(),
}));
vi.mock("@/lib/supabase/server", () => ({ serverClient: m.server }));
vi.mock("@/lib/supabase/admin", () => ({ adminClient: m.admin }));
import { getMember, admitMember } from "@/lib/auth/member";
import { AuthApiError, AuthRetryableFetchError, AuthSessionMissingError } from "@supabase/supabase-js";
const identity = (email = "learner@miet.ac.in", verified = true) => ({
  id: "owner",
  email,
  email_confirmed_at: verified ? "2026-10-27T12:00:00Z" : null,
  app_metadata: { provider: "google" },
  user_metadata: { full_name: "Learner", is_admin: true },
  identities: [
    { provider: "google", identity_data: { email, email_verified: verified } },
  ],
});
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("ADMIN_EMAIL", "organizer@example.com");
  const reads = { select: () => reads, eq: () => reads, maybeSingle: m.read },
    admin = {
      select: () => admin,
      eq: () => admin,
      maybeSingle: m.lookup,
      insert: m.insert,
    };
  m.server.mockResolvedValue({ auth: { getUser: m.user }, from: () => reads });
  m.admin.mockReturnValue({ from: () => admin });
  m.user.mockResolvedValue({ data: { user: identity() }, error: null });
  m.read.mockResolvedValue({
    data: { id: "owner", active: true, is_admin: false },
    error: null,
  });
  m.lookup.mockResolvedValue({ data: null, error: null });
  m.insert.mockResolvedValue({ error: null });
});
afterEach(() => vi.unstubAllEnvs());
test("actual admission service refuses outside and unverified identities before privileged lookup", async () => {
  for (const user of [
    identity("outside@example.com"),
    identity("learner@miet.ac.in", false),
  ]) {
    m.user.mockResolvedValue({ data: { user }, error: null });
    expect(await getMember()).toBeNull();
    await expect(admitMember()).rejects.toThrow(/verified MIET/);
  }
  expect(m.lookup).not.toHaveBeenCalled();
  expect(m.insert).not.toHaveBeenCalled();
});
test("inactive membership remains denied and cannot be recreated by signing in", async () => {
  m.read.mockResolvedValue({
    data: { id: "owner", active: false },
    error: null,
  });
  m.lookup.mockResolvedValue({
    data: { id: "owner", active: false },
    error: null,
  });
  expect(await getMember()).toBeNull();
  await expect(admitMember()).rejects.toThrow(/inactive/);
  expect(m.insert).not.toHaveBeenCalled();
});
test("student user-editable metadata never grants administrator membership", async () => {
  await admitMember();
  expect(m.insert).toHaveBeenCalledWith({
    id: "owner",
    display_name: "Learner",
    is_admin: false,
  });
});
test("private organizer exception requires the configured verified Google identity", async () => {
  m.user.mockResolvedValue({
    data: { user: identity("organizer@example.com") },
    error: null,
  });
  await admitMember();
  expect(m.insert).toHaveBeenCalledWith({
    id: "owner",
    display_name: "Learner",
    is_admin: true,
  });
  m.user.mockResolvedValue({
    data: { user: identity("organizer@example.com", false) },
    error: null,
  });
  await expect(admitMember()).rejects.toThrow(/verified MIET/);
});
test("membership outages do not admit a replacement or expose database details", async () => {
  m.read.mockResolvedValue({
    data: null,
    error: { message: "sensitive database data" },
  });
  m.lookup.mockResolvedValue({
    data: null,
    error: { message: "sensitive database data" },
  });
  await expect(getMember()).rejects.toThrow(
    "Membership service is temporarily unavailable.",
  );
  await expect(admitMember()).rejects.toThrow(
    "Membership service is temporarily unavailable.",
  );
  expect(m.insert).not.toHaveBeenCalled();
});

test.each([
  new AuthRetryableFetchError("private upstream diagnostic", 503),
  new AuthApiError("private rate-limit diagnostic", 429, "over_request_rate_limit"),
])("temporary Auth failures are unavailable, never false signed-out state: %s", async (error) => {
  m.user.mockResolvedValue({ data: { user: null }, error });
  await expect(getMember()).rejects.toThrow(/Membership service.*unavailable/);
  await expect(admitMember()).rejects.toThrow(/Membership service.*unavailable/);
  expect(m.read).not.toHaveBeenCalled();
  expect(m.insert).not.toHaveBeenCalled();
});

test.each([
  new AuthSessionMissingError(),
  new AuthApiError("invalid token", 401, "bad_jwt"),
])("missing or invalid sessions remain guests: %s", async (error) => {
  m.user.mockResolvedValue({ data: { user: null }, error });
  expect(await getMember()).toBeNull();
  expect(m.read).not.toHaveBeenCalled();
});
