import { memberForm } from "@/lib/auth/form";
import { adminClient } from "@/lib/supabase/admin";
export async function POST(request: Request) {
  return memberForm(request, "/settings", async (member, data) => {
    const name = String(data.get("displayName") || "").trim();
    if (!name || name.length > 80)
      throw new Error("Use a display name between 1 and 80 characters.");
    const { error } = await adminClient().rpc("set_member_settings", {
      p_member: member.id,
      p_name: name,
      p_visible: !member.is_admin && data.get("visible") === "on",
    });
    if (error) throw new Error("Could not save your settings.");
  });
}
