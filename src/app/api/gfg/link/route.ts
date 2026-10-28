import { memberForm } from "@/lib/auth/form";
import { adminClient } from "@/lib/supabase/admin";
import { canonicalUsername } from "@/lib/auth/domain";
export async function POST(request: Request) {
  return memberForm(request, "/settings", async (member, data) => {
    if(member.is_admin)throw new Error("Use your MIET student account to connect a student GFG profile.");
    const username = canonicalUsername(String(data.get("username") || ""));
    const client=adminClient();
    const current=await client.from("gfg_links").select("username,status").eq("member_id",member.id).maybeSingle();
    if(current.error)throw new Error("Could not check your saved GFG connection. Retry shortly.");
    if(current.data?.username===username && current.data.status!=="rejected")return;
    const { error } = await client.rpc("link_profile", {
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
