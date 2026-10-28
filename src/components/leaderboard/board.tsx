"use client";
import { useState } from "react";
import Link from "next/link";
import { Trophy, ArrowUpRight } from "lucide-react";
import type { PublicLeaderboardRow, Page, LeaderboardAccount } from "@/lib/types";
import { CompareDialog } from "./compare-dialog";
import {AccountNotice} from "./account-notice";
const when = (s: string) =>
  new Date(s).toLocaleString("en-IN", { timeZone: "UTC" });
export function LeaderboardBoard({
  result,
  order,
  error = "",
  cursor = false,
  account = {kind:"guest"},
}: {
  result?: Page<PublicLeaderboardRow>;
  order: "score" | "solved";
  error?: string;
  cursor?: boolean;
  account?: LeaderboardAccount;
}) {
  const [selected, setSelected] = useState<string[]>([]),
    [open, setOpen] = useState(false);
  const rank = (r: PublicLeaderboardRow) =>
    order === "score" ? r.score_rank : r.solved_rank;
  return (
    <>
      <AccountNotice account={account}/>
      <div className="resource-toolbar">
        <nav className="filter-tabs" aria-label="Leaderboard order">
          <Link
            aria-current={order === "score" ? "page" : undefined}
            href="/leaderboard?order=score"
          >
            Coding score
          </Link>
          <Link
            aria-current={order === "solved" ? "page" : undefined}
            href="/leaderboard?order=solved"
          >
            Problems solved
          </Link>
        </nav>
        <div className="button-row">
        {selected.length>0 && <button className="button secondary" onClick={()=>setSelected([])}>Clear selection</button>}
        <button
          className="button secondary"
          disabled={!selected.length}
          onClick={() => setOpen(true)}
        >
          Compare {selected.length}{" "}
          {selected.length === 1 ? "student" : "students"}
        </button>
        </div>
      </div>
      <p className="ranking-policy">
        {order === "score"
          ? "Equal coding scores share a rank."
          : "Equal solved counts share a rank."}{" "}
        The next rank skips tied positions; 100, 100, 90 ranks 1, 1, 3. The
        other metric and handle order tied rows.
      </p>
      {error ? (
        <div className="empty-state" role="status">
          <Trophy />
          <h2>The board is taking a breather.</h2>
          <p>{error}</p>
          <Link className="button secondary" href="/courses">
            Keep learning
          </Link>
        </div>
      ) : !result?.items.length ? (
        <div className="empty-state">
          <Trophy size={36} />
          <h2>No public profiles yet.</h2>
          <p>
            Only students who choose to share their verified profiles appear here. Your own connection and progress stay in your workspace.
          </p>
          <div className="button-row">
            <Link className="button primary" href="/dashboard" prefetch={false}>
              Open workspace
            </Link>
            <a
              className="button secondary"
              href="https://www.geeksforgeeks.org/explore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Practice on GFG ↗
            </a>
          </div>
        </div>
      ) : (
        <>
          {!cursor && (
            <div className="rank-highlights">
              {result.items.slice(0, 3).map((r) => (
                <article className="rank-highlight" key={r.username}>
                  <span className="eyebrow">RANK {rank(r)}</span>
                  <h2>{r.display_name}</h2>
                  <strong>
                    {(order === "score" ? r.score : r.solved).toLocaleString(
                      "en-IN",
                    )}
                  </strong>
                  <span>
                    {order === "score" ? "GFG coding score" : "problems solved"}
                  </span>
                  <small>@{r.username}</small>
                </article>
              ))}
            </div>
          )}
          <div className="freshness-note">
            <span>
              Oldest displayed snapshot:{" "}
              {result.oldestUpdatedAt
                ? when(result.oldestUpdatedAt)
                : "Unavailable"}{" "}
              UTC
            </span>
            <span>
              Newest displayed snapshot:{" "}
              {result.latestUpdatedAt
                ? when(result.latestUpdatedAt)
                : "Unavailable"}{" "}
              UTC
            </span>
          </div>
          <div className="table-wrap ranking-table">
            <table>
              <caption className="sr-only">
                Registered MIET members ranked by{" "}
                {order === "score" ? "GFG coding score" : "problems solved"}
              </caption>
              <thead>
                <tr>
                  <th>Select</th>
                  <th>Rank</th>
                  <th>Student</th>
                  <th>GFG coding score</th>
                  <th>Problems solved</th>
                  <th>Snapshot</th>
                </tr>
              </thead>
              <tbody>
                {result.items.map((r) => (
                  <tr key={r.username}>
                    <td>
                      <label className="compare-select">
                        <input
                          type="checkbox"
                          aria-label={`Compare ${r.display_name}`}
                          checked={selected.includes(r.username)}
                          disabled={
                            selected.length === 2 &&
                            !selected.includes(r.username)
                          }
                          onChange={(e) =>
                            setSelected((s) =>
                              e.target.checked
                                ? [...s, r.username]
                                : s.filter((x) => x !== r.username),
                            )
                          }
                        />
                      </label>
                    </td>
                    <td>#{rank(r)}</td>
                    <td>
                      <a
                        href={`https://www.geeksforgeeks.org/profile/${r.username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {r.display_name} <ArrowUpRight size={14} />
                      </a>
                      <small>@{r.username}</small>
                    </td>
                    <td>{r.score.toLocaleString("en-IN")}</td>
                    <td>{r.solved.toLocaleString("en-IN")}</td>
                    <td>
                      <span className="badge neutral">
                        {r.source === "verified_import"
                          ? "Verified import"
                          : "GFG sync"}
                      </span>
                      <small>{when(r.updated_at)} UTC</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {result.nextCursor && (
            <Link
              className="button secondary"
              href={`/leaderboard?order=${order}&cursor=${encodeURIComponent(result.nextCursor)}`}
            >
              Next 50 members ↗
            </Link>
          )}
        </>
      )}
      <p className="quiet-note">
        Participating verified MIET students, rather than the full GFG institute
        leaderboard. Public visibility is optional. Snapshots are saved totals,
        not a live activity feed.
      </p>
      <CompareDialog
        handles={selected}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
