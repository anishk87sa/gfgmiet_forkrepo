import { memberForm } from "@/lib/auth/form";
import { reviewImport } from "@/lib/gfg/imports";
export async function POST(request: Request) {
  return memberForm(request, "/admin", async (member, data) => {
    if (!member.is_admin) throw new Error("Admin access is required.");
    const id = String(data.get("importId") || ""),
      decision = data.get("decision"),
      reason = String(data.get("reason") || "").trim();
    if (
      !/^[a-f0-9-]{36}$/.test(id) ||
      (decision !== "approved" && decision !== "rejected")
    )
      throw new Error("Use a valid import decision.");
    if (reason.length < 10 || reason.length > 500)
      throw new Error(
        "Please record a review reason between10 and500 characters.",
      );
    if (decision === "approved" && data.get("confirm") !== "on")
      throw new Error("Please confirm source and complete-list verification.");
    await reviewImport(member, id, decision, reason);
  });
}
