import Link from "next/link";
import { Trophy, ArrowUpRight } from "lucide-react";
import { getLeaderboard } from "@/lib/leaderboard";
export const dynamic = "force-dynamic";
export const metadata = { title: "Campus leaderboard" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; cursor?: string }>;
}) {
  const params = await searchParams;
  const order = params.order === "solved" ? "solved" : "score";
  let result;
  let error = "";
  try {
    result = await getLeaderboard(order, params.cursor || null);
  } catch {
    error =
      "The leaderboard is temporarily unavailable. Please try again soon.";
  }
  return (
    <main id="main" className="container page-main">
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            GROWING TOGETHER, ONE PROBLEM AT A TIME
          </span>
          <h1>
            A little progress.
            <br />A shared ambition.
          </h1>
          <p>
            Verified MIET members. Real GFG practice. A place for your
            consistency.
          </p>
        </div>
        <Link className="button secondary small" href="/join">
          Find your place <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="resource-toolbar">
        <nav className="filter-tabs" aria-label="Leaderboard order">
          <Link
            className={order === "score" ? "active" : ""}
            href="/leaderboard?order=score"
          >
            Coding score
          </Link>
          <Link
            className={order === "solved" ? "active" : ""}
            href="/leaderboard?order=solved"
          >
            Problems solved
          </Link>
        </nav>
        <span className="eyebrow">
          {result?.latestUpdatedAt
            ? `NEWEST DISPLAYED SYNC ${new Date(result.latestUpdatedAt!).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}`
            : "VERIFIED CAMPUS MEMBERS"}
        </span>
      </div>
      {error ? (
        <div className="empty-state" role="status">
          <Trophy size={34} />
          <h2>We’ll be right back.</h2>
          <p>{error}</p>
          <Link className="button secondary" href="/resources">
            Keep learning
          </Link>
        </div>
      ) : !result?.items.length ? (
        <div className="empty-state">
          <Trophy size={38} />
          <h2>No verified members yet.</h2>
          <p>
            Be part of the first chapter. Join with your MIET email, link your
            GFG profile and complete verification to take your place.
          </p>
          <Link className="button" href="/join">
            Join the community <ArrowUpRight size={16} />
          </Link>
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">
                Registered MIET members ranked by{" "}
                {order === "score" ? "coding score" : "problems solved"}
              </caption>
              <thead>
                <tr>
                  <th>RANK</th>
                  <th>BUILDER</th>
                  <th>CODING SCORE</th>
                  <th>PROBLEMS SOLVED</th>
                </tr>
              </thead>
              <tbody>
                {result.items.map((r) => (
                  <tr key={r.username}>
                    <td>
                      {String(
                        order === "score" ? r.score_rank : r.solved_rank,
                      ).padStart(2, "0")}
                    </td>
                    <td>
                      <a
                        href={`https://www.geeksforgeeks.org/profile/${r.username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {r.display_name} <ArrowUpRight size={12} />
                      </a>
                      <br />
                      <small className="muted">@{r.username}</small>
                    </td>
                    <td>{r.score.toLocaleString("en-IN")}</td>
                    <td>{r.solved.toLocaleString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {result.nextCursor && (
            <Link
              className="button secondary"
              style={{ marginTop: 25 }}
              href={`/leaderboard?order=${order}&cursor=${encodeURIComponent(result.nextCursor)}`}
            >
              Next 50 members <ArrowUpRight size={16} />
            </Link>
          )}
        </>
      )}
      <div className="quiet-note">
        This ranks participating website members, not the full GFG institute
        leaderboard. Equal values in the selected metric share a rank. Rows then sort by the other metric and handle. Public visibility is optional.
      </div>
    </main>
  );
}
