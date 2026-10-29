import Link from "next/link";
import { getLeaderboard } from "@/lib/leaderboard";
import {getLeaderboardAccount} from "@/lib/leaderboard-account";
import { LeaderboardBoard } from "@/components/leaderboard/board";
import { getMember } from "@/lib/auth/member";
import { WorkspaceShell } from "@/components/workspace/shell";
import { PublicSiteFrame } from "@/components/site-frame";
export const dynamic = "force-dynamic";
export const metadata = { title: "Campus leaderboard" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; cursor?: string }>;
}) {
  const params = await searchParams,
    order = params.order === "solved" ? "solved" : "score";
  let result, error = "";
  try {
    result = await getLeaderboard(
      order,
      typeof params.cursor === "string" ? params.cursor : null,
    );
  } catch {
    error = "The leaderboard is temporarily unavailable. Try again soon.";
  }
  const account=await getLeaderboardAccount(order);
  let member = null;
  try { member = await getMember(); }
  catch { /* Optional identity failure must not hide the public board. */ }
  const content = (
    <main id="main" className="container page-main leaderboard-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">THE CAMPUS PRACTICE BOARD</span>
          <h1>Campus leaderboard.</h1>
          <p>
            Saved GFG coding scores and solved problems from verified MIET students.
          </p>
        </div>
        <Link className="button secondary" prefetch={false} href={account.kind==="organizer"?"/admin":account.kind==="member"?"/profile":"/dashboard"}>
          {account.kind==="organizer"?"Manage community":account.kind==="member"?"View my profile":"Open workspace"} ↗
        </Link>
      </div>
      <LeaderboardBoard
        result={result}
        order={order}
        error={error}
        cursor={!!params.cursor}
        account={account}
      />
    </main>
  );
  return member
    ? <WorkspaceShell member={member} active="leaderboard">{content}</WorkspaceShell>
    : <PublicSiteFrame>{content}</PublicSiteFrame>;
}
