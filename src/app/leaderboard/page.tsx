import Link from "next/link";
import { getLeaderboard } from "@/lib/leaderboard";
import { getMember } from "@/lib/auth/member";
import { adminClient } from "@/lib/supabase/admin";
import { LeaderboardBoard } from "@/components/leaderboard/board";
export const dynamic = "force-dynamic";
export const metadata = { title: "Campus leaderboard" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; cursor?: string }>;
}) {
  const params = await searchParams,
    order = params.order === "solved" ? "solved" : "score";
  let result,
    error = "",
    ownRank: null | number = null,
    showOwn = false;
  try {
    result = await getLeaderboard(
      order,
      typeof params.cursor === "string" ? params.cursor : null,
    );
  } catch {
    error = "The leaderboard is temporarily unavailable. Try again soon.";
  }
  try {
    const member = await getMember();
    if (member && !member.is_admin) {
      showOwn = true;
      const { data } = await adminClient()
        .from("leaderboard_entries")
        .select("score_rank,solved_rank")
        .eq("member_id", member.id)
        .maybeSingle();
      ownRank = data
        ? Number(order === "score" ? data.score_rank : data.solved_rank)
        : null;
    }
  } catch {
    /* Public rankings remain useful during an account-service outage. */
  }
  return (
    <main id="main" className="container page-main">
      <div className="page-heading">
        <div>
          <span className="eyebrow">THE CAMPUS PRACTICE BOARD</span>
          <h1>
            A little progress.
            <br />A shared ambition.
          </h1>
          <p>
            Real practice, shared momentum. Compare saved GFG coding scores and
            solved problems with verified MIET peers.
          </p>
        </div>
        <Link className="button secondary" href="/profile">
          Your GFG journey ↗
        </Link>
      </div>
      {showOwn && (
        <Link className="own-rank" href="/profile">
          {ownRank
            ? `Your rank: #${ownRank}`
            : "Your profile is private or awaiting verification."}{" "}
          View your profile ↗
        </Link>
      )}
      <LeaderboardBoard
        result={result}
        order={order}
        error={error}
        cursor={!!params.cursor}
      />
    </main>
  );
}
