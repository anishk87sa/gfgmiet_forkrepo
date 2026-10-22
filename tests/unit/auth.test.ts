import { test, expect } from "vitest";
import { admittedIdentity, validMutationOrigin } from "@/lib/auth/policy";
const user = {
  email: "student@miet.ac.in",
  email_confirmed_at: "2026-10-22",
  app_metadata: { provider: "google" },
  identities: [{ provider: "google" }],
};
test("only confirmed college Google identities are admitted", () => {
  expect(admittedIdentity(user)).toBe(true);
  expect(admittedIdentity({ ...user, email: "person@gmail.com" })).toBe(false);
  expect(admittedIdentity({ ...user, email_confirmed_at: undefined })).toBe(
    false,
  );
  expect(
    admittedIdentity({
      ...user,
      app_metadata: { provider: "email" },
      identities: [{ provider: "email" }],
    }),
  ).toBe(false);
});
test("origin validation rejects cross-site and malformed mutations", () => {
  expect(
    validMutationOrigin(
      "https://gfgmiet.vercel.app",
      "https://gfgmiet.vercel.app",
    ),
  ).toBe(true);
  expect(
    validMutationOrigin("https://attacker.com", "https://gfgmiet.vercel.app"),
  ).toBe(false);
  expect(validMutationOrigin(null, "https://gfgmiet.vercel.app")).toBe(false);
});
test("private admin allowlist is the only non-MIET admission exception", () => {
  const admin = { ...user, email: "private-admin@example.com" };
  expect(admittedIdentity(admin, "private-admin@example.com")).toBe(true);
  expect(admittedIdentity(admin)).toBe(false);
  expect(
    admittedIdentity(
      { ...admin, email: "attacker@example.com" },
      "private-admin@example.com",
    ),
  ).toBe(false);
  expect(
    admittedIdentity(
      { ...admin, email_confirmed_at: undefined },
      "private-admin@example.com",
    ),
  ).toBe(false);
});
