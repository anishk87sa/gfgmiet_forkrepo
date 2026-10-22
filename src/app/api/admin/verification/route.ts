import { memberForm } from "@/lib/auth/form";
import { adminClient } from "@/lib/supabase/admin";
export async function POST(request: Request) {
  return memberForm(request, "/admin", async (member, data) => {
    if (!member.is_admin) throw new Error("Admin access is required.");
    const id = String(data.get("memberId"));
    if (!/^[a-f0-9-]{36}$/.test(id))
      throw new Error("Use a valid member reference.");
    const method = String(data.get("method") || "").trim();
    if (method.length < 10 || method.length > 500)
      throw new Error(
        "Please record a verification method between 10 and 500 characters.",
      );
    const { error } = await adminClient().rpc("review_link", {
      p_admin: member.id,
      p_member: id,
      p_decision: data.get("decision"),
      p_control: data.get("control") === "on",
      p_email: data.get("email") === "on",
      p_method: method,
      p_username: data.get("username"),
      p_requested_at: data.get("requestedAt"),
    });
    if (error)
      throw new Error(
        error.code === "23505"
          ? "This GFG account is already verified for another member."
          : error.message.includes("changed")
            ? "Profile review changed. Reload the queue and verify the current request."
            : "Both profile control and matching college email must be verified before approval.",
      );
  });
}
