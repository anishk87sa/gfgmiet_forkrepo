import { adminClient } from "@/lib/supabase/admin";
import { fetchGfgSnapshot } from "./source";
import type { GfgSnapshot, Member } from "@/lib/types";
export async function saveGfgSnapshot(memberId: string, snapshot: GfgSnapshot) {
  if (!snapshot.complete)
    throw new Error(
      "GFG did not return the complete problem list. Saved progress was retained.",
    );
  const { error } = await adminClient().rpc("store_snapshot", {
    p_member: memberId,
    p_username: snapshot.username,
    p_score: snapshot.score,
    p_solved: snapshot.solved,
    p_difficulty: snapshot.difficulty,
    p_problems: snapshot.problems,
  });
  if (error)
    throw new Error(
      error.message.includes("decreased")
        ? "GFG totals decreased. Saved progress was retained; organizer review is required."
        : "Could not save the updated GFG snapshot.",
    );
}
export async function refreshMember(
  member: Member,
): Promise<{ status: "updated" | "cached" | "unavailable" }> {
  const admin = adminClient();
  const { data: link, error } = await admin
    .from("gfg_links")
    .select("username,status,control_verified,email_verified")
    .eq("member_id", member.id)
    .maybeSingle();
  if (
    error ||
    !link ||
    link.status !== "approved" ||
    !link.control_verified ||
    !link.email_verified
  )
    throw new Error("Please complete GFG profile verification before syncing.");
  const { data: claimed, error: leaseError } = await admin.rpc(
    "claim_refresh",
    { p_member: member.id },
  );
  if (leaseError) throw new Error("Could not start a profile refresh.");
  if (!claimed) return { status: "cached" };
  try {
    const snapshot = await fetchGfgSnapshot(
      link.username,
      AbortSignal.timeout(15000),
    );
    await saveGfgSnapshot(member.id, snapshot);
    return { status: "updated" };
  } catch (e) {
    const note =
      e instanceof Error ? e.message : "GFG is temporarily unavailable.";
    await admin
      .from("gfg_stats")
      .update({ status: "stale", last_error: note.slice(0, 180) })
      .eq("member_id", member.id);
    await admin
      .from("refresh_leases")
      .update({ locked_until: new Date().toISOString() })
      .eq("member_id", member.id);
    throw new Error(note);
  }
}
