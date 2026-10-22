import { createClient } from "@supabase/supabase-js";
import { backendConfigured } from "./config";
import type { PublicLeaderboardRow, Page } from "./types";
export async function getLeaderboard(
  order: "score" | "solved",
  cursor: string | null,
): Promise<Page<PublicLeaderboardRow>> {
  if (!backendConfigured())
    throw new Error("Leaderboard service is being configured.");
  // Read a small public projection only. Rank is computed globally in PostgreSQL.
  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            cache: "force-cache",
            next: { revalidate: 60, tags: ["leaderboard"] },
          }),
      },
    },
  );
  let last: { a: number; b: number; u: string } | null = null;
  if (cursor) {
    try {
      last = JSON.parse(Buffer.from(cursor, "base64url").toString());
      if (
        !last ||
        !Number.isSafeInteger(last.a) ||
        !Number.isSafeInteger(last.b) ||
        !/^[a-z0-9_-]{2,50}$/.test(last.u)
      )
        throw new Error();
    } catch {
      throw new Error("Invalid page cursor.");
    }
  }
  const primary = order === "score" ? "score" : "solved",
    secondary = order === "score" ? "solved" : "score";
  let query = client
    .from("leaderboard_entries")
    .select(
      "display_name,username,score,solved,score_rank,solved_rank,updated_at",
    )
    .order(primary, { ascending: false })
    .order(secondary, { ascending: false })
    .order("username")
    .limit(51);
  if (last)
    query = query.or(
      `${primary}.lt.${last.a},and(${primary}.eq.${last.a},${secondary}.lt.${last.b}),and(${primary}.eq.${last.a},${secondary}.eq.${last.b},username.gt.${last.u})`,
    );
  const { data, error } = await query;
  if (error) throw new Error("Leaderboard is temporarily unavailable.");
  const items = (data || []).slice(0, 50) as PublicLeaderboardRow[];
  const end = items.at(-1);
  return {
    items,
    nextCursor:
      data && data.length > 50 && end
        ? Buffer.from(
            JSON.stringify({
              a: end[primary],
              b: end[secondary],
              u: end.username,
            }),
          ).toString("base64url")
        : null,
    updatedAt: items.reduce<string | null>(
      (a, b) => (!a || b.updated_at > a ? b.updated_at : a),
      null,
    ),
  };
}
