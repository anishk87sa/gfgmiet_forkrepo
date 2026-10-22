import { revalidateTag } from "next/cache";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";
export async function deleteMembership(id: string) {
  const admin = adminClient();
  const { error } = await admin.rpc("remove_membership", { p_member: id });
  if (error) throw new Error("Could not remove your membership.");
  revalidateTag("leaderboard", { expire: 0 });
  const client = await serverClient();
  await client!.auth.signOut({ scope: "global" });
  const { error: deleteError } = await admin.auth.admin.deleteUser(id);
  if (deleteError)
    throw new Error(
      "Profile data removed, but account removal needs an organizer.",
    );
}
