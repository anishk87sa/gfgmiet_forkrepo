import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { safeReturnPath } from "./domain";
import { admittedIdentity } from "./policy";
import type { Member } from "@/lib/types";
import { assertAuthServiceAvailable, MembershipUnavailableError } from "./errors";
export async function getMember(): Promise<Member | null> {
  const client = await serverClient();
  if (!client) return null;
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  assertAuthServiceAvailable(error);
  if (error || !user || !admittedIdentity(user, process.env.ADMIN_EMAIL))
    return null;
  const { data: member, error: readError } = await client
    .from("members")
    .select("id,display_name,is_admin,public_visible,active")
    .eq("id", user.id)
    .maybeSingle();
  if (readError)
    throw new MembershipUnavailableError();
  return member?.active ? (member as Member) : null;
}
export async function admitMember() {
  const client = await serverClient();
  if (!client) throw new Error("Membership service is not configured.");
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  assertAuthServiceAvailable(error);
  if (error || !user || !admittedIdentity(user, process.env.ADMIN_EMAIL))
    throw new Error("Use your verified MIET Google account.");
  const admin = adminClient();
  const { data: existing, error: lookup } = await admin
    .from("members")
    .select("id,active")
    .eq("id", user.id)
    .maybeSingle();
  if (lookup) throw new MembershipUnavailableError();
  if (existing && !existing.active)
    throw new Error("This membership is inactive.");
  if (!existing) {
    const label = String(
      user.user_metadata.full_name ||
        user.email?.split("@")[0] ||
        "MIET member",
    ).slice(0, 80);
    const { error: insertError } = await admin
      .from("members")
      .insert({
        id: user.id,
        display_name: label,
        is_admin:
          !!process.env.ADMIN_EMAIL &&
          user.email?.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase(),
      });
    if (insertError && insertError.code !== "23505")
      throw new MembershipUnavailableError();
  }
}
export async function requireMember(returnTo = "/dashboard"): Promise<Member> {
  const member = await getMember();
  if (!member) redirect(`/sign-in?next=${encodeURIComponent(safeReturnPath(returnTo))}`);
  return member;
}
export async function requireAdmin(): Promise<Member> {
  const member = await requireMember("/admin");
  if (!member.is_admin) redirect("/dashboard");
  return member;
}
