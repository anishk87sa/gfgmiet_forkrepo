import { NextResponse } from "next/server";
import { getLeaderboard } from "@/lib/leaderboard";
export async function GET(request: Request) {
  const p = new URL(request.url).searchParams;
  try {
    return NextResponse.json(
      await getLeaderboard(
        p.get("order") === "solved" ? "solved" : "score",
        p.get("cursor"),
      ),
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error && error.message === "Invalid page cursor." ? "Invalid page cursor. Reset the ranking filter." : "Leaderboard temporarily unavailable." },
      { status: error instanceof Error && error.message === "Invalid page cursor." ? 400 : 503, headers:{"Cache-Control":"no-store"} },
    );
  }
}
