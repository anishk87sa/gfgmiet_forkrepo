import { memberForm } from "@/lib/auth/form";
import { deleteMembership } from "@/lib/member-delete";
export async function POST(request: Request) {
  return memberForm(request, "/join", async (member, data) => {
    if (data.get("confirm") !== "on")
      throw new Error("Please confirm membership deletion.");
    await deleteMembership(member.id);
  }, "/settings");
}
