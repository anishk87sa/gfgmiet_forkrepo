import { memberForm } from "@/lib/auth/form";
import { refreshMember } from "@/lib/gfg/store";
export async function POST(request: Request) {
  return memberForm(request, "/dashboard", async (member) => {
    const result = await refreshMember(member);
    if (result.status === "cached")
      throw new Error(
        "Please wait 30 minutes between refreshes. Your saved progress is shown.",
      );
  });
}
