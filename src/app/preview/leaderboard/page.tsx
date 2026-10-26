import { notFound } from "next/navigation";
import { LeaderboardBoard } from "@/components/leaderboard/board";
export const dynamic = "force-dynamic";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { order } = await searchParams;
  return (
    <main id="main" className="container page-main">
      <h1>Development leaderboard sample</h1>
      <p>
        Illustrative local fixtures only. No real students or production
        statistics.
      </p>
      <LeaderboardBoard
        order={order === "solved" ? "solved" : "score"}
        result={{
          items: ["sample_one", "sample_two", "sample_three"].map(
            (username, i) => ({
              username,
              display_name: `Sample ${i + 1}`,
              score: i < 2 ? 100 : 90,
              solved: i < 2 ? 40 : 30,
              score_rank: i < 2 ? 1 : 3,
              solved_rank: i < 2 ? 1 : 3,
              updated_at: `2026-10-${20 + i}T12:00:00Z`,
              source: "verified_import",
            }),
          ),
          oldestUpdatedAt: "2026-10-20T12:00:00Z",
          latestUpdatedAt: "2026-10-22T12:00:00Z",
          nextCursor: null,
        }}
      />
    </main>
  );
}
