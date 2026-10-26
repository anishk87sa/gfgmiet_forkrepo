import { adminClient } from "@/lib/supabase/admin";
import type { Member, Problem } from "@/lib/types";
import { parseImportedSnapshot } from "./parse";
export type ImportStatus = {
  id: string;
  status: "pending" | "approved" | "rejected" | "expired";
  submittedAt: string;
  expiresAt: string;
  reviewedAt: string | null;
  reason: string | null;
};
export type ImportPreview = {
  id: string;
  username: string;
  score: number;
  solved: number;
  submittedAt: string;
  oldScore?: number | null;
  oldSolved?: number | null;
  problems?: Problem[];
  offset?: number;
};
function safeError(message: string) {
  return new Error(
    message.includes("30 minutes")
      ? "Please wait 30 minutes before submitting another import."
      : message.includes("changed") ||
          message.includes("expired") ||
          message.includes("reviewed")
        ? "Profile data changed or the import expired. Request a fresh review."
        : message.includes("capacity") || message.includes("budget")
          ? "The import queue is at its storage limit. Please retry later."
          : "Could not process this import. Check verification and retry.",
  );
}
function organizer(member: Member) {
  if (!member.active || !member.is_admin)
    throw new Error("Admin access is required.");
}
export async function submitImport(member: Member, input: unknown) {
  const snapshot = parseImportedSnapshot(input);
  if (Buffer.byteLength(JSON.stringify(snapshot), "utf8") > 3 * 1024 * 1024)
    throw new Error("The prepared import is too large.");
  const client = adminClient();
  const { data: link } = await client
    .from("gfg_links")
    .select("username,requested_at")
    .eq("member_id", member.id)
    .maybeSingle();
  if (!link || link.username !== snapshot.username)
    throw new Error(
      "The import username must match your verified GFG connection.",
    );
  const { data, error } = await client.rpc("submit_gfg_import", {
    p_member: member.id,
    p_username: link.username,
    p_requested_at: link.requested_at,
    p_snapshot: snapshot,
  });
  if (error) throw safeError(error.message);
  return data as { id: string; status: "pending" };
}
export async function getImportStatus(
  member: Member,
): Promise<ImportStatus | null> {
  const { data, error } = await adminClient().rpc("get_member_gfg_import", {
    p_member: member.id,
  });
  if (error) throw safeError(error.message);
  return data;
}
export async function listImports(member: Member): Promise<ImportPreview[]> {
  organizer(member);
  const { data, error } = await adminClient().rpc("list_gfg_imports", {
    p_admin: member.id,
  });
  if (error) throw safeError(error.message);
  return data || [];
}
export async function getImport(
  member: Member,
  id: string,
  offset = 0,
): Promise<ImportPreview | null> {
  organizer(member);
  const { data, error } = await adminClient().rpc("get_gfg_import", {
    p_admin: member.id,
    p_import: id,
    p_offset: offset,
  });
  if (error) throw safeError(error.message);
  return data;
}
export async function reviewImport(
  member: Member,
  id: string,
  decision: "approved" | "rejected",
  reason: string,
) {
  organizer(member);
  const { error } = await adminClient().rpc("review_gfg_import", {
    p_admin: member.id,
    p_import: id,
    p_decision: decision,
    p_reason: reason,
  });
  if (error) throw safeError(error.message);
}
