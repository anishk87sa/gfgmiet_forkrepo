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
  } catch {
    return NextResponse.json(
      { error: "Leaderboard temporarily unavailable." },
      { status: 503 },
    );
  }
}
