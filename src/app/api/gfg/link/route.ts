import { memberForm } from "@/lib/auth/form";
import { adminClient } from "@/lib/supabase/admin";
import { canonicalUsername } from "@/lib/auth/domain";
export async function POST(request: Request) {
  return memberForm(request, "/settings", async (member, data) => {
    const username = canonicalUsername(String(data.get("username") || ""));
    const { error } = await adminClient().rpc("link_profile", {
      p_member: member.id,
      p_username: username,
    });
    if (error)
      throw new Error(
        error.message.includes("30 minutes")
          ? "Please wait 30 minutes before changing your GFG link."
          : "Could not request GFG verification.",
      );
  });
}
