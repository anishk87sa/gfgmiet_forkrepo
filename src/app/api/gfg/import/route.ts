import { NextResponse } from "next/server";
import { requireOrigin } from "@/lib/auth/mutation";
import { getMember } from "@/lib/auth/member";
import { readJsonBody } from "@/lib/auth/json";
import { submitImport } from "@/lib/gfg/imports";
export async function POST(request: Request) {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    requireOrigin(request);
  } catch {
    return NextResponse.json(
      { message: "This request is not allowed." },
      { status: 403, headers },
    );
  }
  let member;try{member=await getMember();}catch{return NextResponse.json({message:"Membership service is temporarily unavailable. Retry shortly."},{status:503,headers});}
  if (!member)
    return NextResponse.json(
      { message: "Sign in to submit a profile import." },
      { status: 401, headers },
    );
  if (member.is_admin)
    return NextResponse.json(
      { message: "Imports are for verified student profiles." },
      { status: 403, headers },
    );
  try {
    const body = await readJsonBody(request, 3 * 1024 * 1024);
    if (!body || typeof body !== "object" || Array.isArray(body))
      throw new Error("Use a valid import request.");
    const value = body as Record<string, unknown>;
    if (
      value.consent !== true ||
      Object.keys(value).some((k) => !["consent", "snapshot"].includes(k))
    )
      throw new Error("Please consent to organizer review of this snapshot.");
    return NextResponse.json(
      {
        ...(await submitImport(member, value.snapshot)),
        message:
          "Import submitted for organizer review. Your existing stats are unchanged until approval.",
      },
      { status: 202, headers },
    );
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "Could not submit the import.";
    const safe = /^(Use |The |Please |Profile |Could not |GFG |Import )/.test(
      message,
    )
      ? message
      : "The import could not be processed. Check its format and retry.";
    return NextResponse.json({ message: safe }, { status: 422, headers });
  }
}
