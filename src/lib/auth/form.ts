import { NextResponse } from "next/server";
import { getMember } from "./member";
import { requireOrigin } from "./mutation";
import { siteUrl } from "@/lib/config";
import type { Member } from "@/lib/types";
import { revalidateTag } from "next/cache";
export async function memberForm(
  request: Request,
  target: string,
  action: (member: Member, data: FormData) => Promise<void>,
  errorTarget: string = target,
) {
  try {
    requireOrigin(request);
    const member = await getMember();
    if (!member)
      return NextResponse.redirect(new URL("/sign-in", siteUrl()), 303);
    if (Number(request.headers.get("content-length") || 0) > 5000)
      throw new Error("The submitted form is too large.");
    await action(member, await request.formData());
    revalidateTag("leaderboard", { expire: 0 });
    return NextResponse.redirect(new URL(`${target}?saved=1`, siteUrl()), 303);
  } catch (e) {
    const known =
      e instanceof Error &&
      /^(Use |Please |Only |Both |This |Profile |Complete |GFG |Could not |Admin |The submitted)/.test(
        e.message,
      )
        ? e.message
        : "The request could not be completed. Please try again.";
    return NextResponse.redirect(
      new URL(
        `${errorTarget}?error=${encodeURIComponent(known.slice(0, 180))}`,
        siteUrl(),
      ),
      303,
    );
  }
}
