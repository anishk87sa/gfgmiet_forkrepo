import { test, expect, vi } from "vitest";
import { deleteMembership } from "@/lib/member-delete";
const state = vi.hoisted(() => ({
  cache: new Map([["leaderboard", "old member"]]),
  removed: false,
}));
vi.mock("next/cache", () => ({
  revalidateTag() {
    state.cache.clear();
  },
}));
vi.mock("@/lib/supabase/admin", () => ({
  adminClient: () => ({
    async rpc() {
      state.removed = true;
      return { error: null };
    },
    auth: {
      admin: {
        async deleteUser() {
          return { error: new Error("provider down") };
        },
      },
    },
  }),
}));
vi.mock("@/lib/supabase/server", () => ({
  serverClient: async () => ({
    auth: { signOut: async () => ({ error: null }) },
  }),
}));
test("successful membership removal clears public cache even when Auth cleanup fails", async () => {
  await expect(deleteMembership("member-1")).rejects.toThrow(/organizer/);
  expect(state.removed).toBe(true);
  expect(state.cache.has("leaderboard")).toBe(false);
});
