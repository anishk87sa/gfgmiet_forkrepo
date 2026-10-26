import { NextResponse } from "next/server";
import { getPublicComparison } from "@/lib/leaderboard";
export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("handles") || "",
    handles = raw.split(","),
    headers = { "Cache-Control": "no-store" };
  if (
    handles.length > 2 ||
    handles.some((h) => !/^[a-z0-9_-]{2,50}$/.test(h)) ||
    new Set(handles).size !== handles.length
  )
    return NextResponse.json(
      { message: "Choose one or two valid public handles." },
      { status: 400, headers },
    );
  try {
    const items = await getPublicComparison(handles);
    return NextResponse.json(
      {
        items,
        message:
          items.length < handles.length
            ? "Some selected profiles are not publicly available."
            : "",
      },
      { headers },
    );
  } catch {
    return NextResponse.json(
      { message: "Comparison is temporarily unavailable. Retry shortly." },
      { status: 503, headers },
    );
  }
}
