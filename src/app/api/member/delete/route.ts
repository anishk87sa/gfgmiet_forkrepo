import { memberForm } from "@/lib/auth/form";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";
export async function POST(request: Request) {
  return memberForm(request, "/join", async (member, data) => {
    if (data.get("confirm") !== "on")
      throw new Error("Please confirm membership deletion.");
    const admin = adminClient();
    const { error } = await admin.rpc("remove_membership", {
      p_member: member.id,
    });
    if (error) throw new Error("Could not remove your membership.");
    const client = await serverClient();
    await client!.auth.signOut({ scope: "global" });
    const { error: deleteError } = await admin.auth.admin.deleteUser(member.id);
    if (deleteError)
      throw new Error(
        "Profile data removed, but account removal needs an organizer.",
      );
  });
}
