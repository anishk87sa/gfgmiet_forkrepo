import { describe, test, expect } from "vitest";
import {
  isMietEmail,
  safeReturnPath,
  canonicalUsername,
} from "@/lib/auth/domain";
describe("college admission", () => {
  test.each(["student@miet.ac.in", " Divyom.Kumar.CSE.2025@MIET.AC.IN "])(
    "admits exact verified domain address %s",
    (value) => expect(isMietEmail(value)).toBe(true),
  );
  test.each([
    "student@sub.miet.ac.in",
    "student@miet.ac.in.attacker.com",
    "student@notmiet.ac.in",
    "@miet.ac.in",
    "a@@miet.ac.in",
    "a b@miet.ac.in",
    "a@miet.ac.in\nBcc:a@evil.com",
  ])("rejects malformed/lookalike %s", (value) =>
    expect(isMietEmail(value)).toBe(false),
  );
  test("redirects remain inside the application", () => {
    expect(safeReturnPath("https://evil.com")).toBe("/dashboard");
    expect(safeReturnPath("//evil.com")).toBe("/dashboard");
    expect(safeReturnPath("/settings")).toBe("/settings");
    expect(safeReturnPath("/profile")).toBe("/profile");
    expect(safeReturnPath("/learning")).toBe("/learning");
    expect(safeReturnPath("/admin?next=https://evil.com")).toBe("/dashboard");
    expect(safeReturnPath("/\\evil.com")).toBe("/dashboard");
  });
  test("only GFG usernames or canonical profile URLs are accepted", () => {
    expect(
      canonicalUsername("https://www.geeksforgeeks.org/profile/hello_123"),
    ).toBe("hello_123");
    expect(() => canonicalUsername("https://evil.com/hello")).toThrow();
    expect(() => canonicalUsername("x?redirect=evil")).toThrow();
  });
});
