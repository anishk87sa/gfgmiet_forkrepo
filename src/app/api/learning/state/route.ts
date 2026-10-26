import { NextResponse } from "next/server";
import { getMember } from "@/lib/auth/member";
import { getLearningState } from "@/lib/learning/store";
export async function GET() {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    const member = await getMember();
    return NextResponse.json(
      member
        ? { authenticated: true, state: await getLearningState(member.id) }
        : {
            authenticated: false,
            state: { completedIds: [], bookmarkIds: [] },
          },
      { headers },
    );
  } catch {
    return NextResponse.json(
      { message: "Learning service is temporarily unavailable." },
      { status: 503, headers },
    );
  }
}
