import { requireMember } from "@/lib/auth/member";
import { adminClient } from "./supabase/admin";
import { gfgSyncEnabled } from "./gfg/contracts";
import { serverClient } from "@/lib/supabase/server";
import type { WorkspaceData } from "./workspace-types";
export async function loadWorkspace(
  params: { offset?: string; q?: string; saved?: string; error?: string } = {},
  returnTo: "/dashboard" | "/profile" = "/dashboard",
): Promise<WorkspaceData> {
  const member = await requireMember(returnTo),
    client = (await serverClient())!,
    offset = Math.max(
      0,
      Math.min(20000, Math.floor(Number(params.offset) || 0)),
    ),
    query = (params.q || "").slice(0, 100);
  const [link, stats, history, problems, rank, lease] = await Promise.all([
    client
      .from("gfg_links")
      .select("username,status,control_verified,email_verified,requested_at")
      .eq("member_id", member.id)
      .maybeSingle(),
    client
      .from("gfg_stats")
      .select("score,solved,difficulty,fetched_at,status,last_error,source")
      .eq("member_id", member.id)
      .maybeSingle(),
    client
      .from("metric_history")
      .select("day,score,solved")
      .eq("member_id", member.id)
      .order("day", { ascending: false })
      .limit(30),
    client.rpc("get_solved_page", {
      owner_id: member.id,
      page_offset: offset,
      search_query: query,
    }),
    adminClient()
      .from("leaderboard_entries")
      .select("score_rank,solved_rank")
      .eq("member_id", member.id)
      .maybeSingle(),
    adminClient()
      .from("refresh_leases")
      .select("last_requested_at,link_requested_at")
      .eq("member_id", member.id)
      .maybeSingle(),
  ]);
  return {
    member,
    todayUtc: new Date().toISOString().slice(0, 10),
    myRank:
      !member.is_admin && rank.data
        ? {
            scoreRank: Number(rank.data.score_rank),
            solvedRank: Number(rank.data.solved_rank),
          }
        : null,
    sync: {
      status: gfgSyncEnabled() ? "cooldown" : "blocked",
      lastSyncedAt: stats.data?.fetched_at || null,
      nextAllowedAt:
        lease.data &&
        link.data &&
        lease.data.link_requested_at === link.data.requested_at
          ? new Date(
              Date.parse(lease.data!.last_requested_at) + 30 * 60 * 1000,
            ).toISOString()
          : null,
      message: gfgSyncEnabled()
        ? "Refresh your verified GFG profile when it is ready."
        : "Automatic sync is awaiting setup. Use a reviewed import to update your profile.",
    },
    link: link.data,
    stats: stats.data,
    history: history.data || [],
    problems: problems.data || [],
    offset,
    query,
    dataError: !!(link.error || stats.error),
    historyError: !!history.error,
    problemsError: !!problems.error,
    message: params.saved ? "Your latest practice data is ready." : undefined,
    error: params.error?.slice(0, 180),
  };
}
