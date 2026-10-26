import { requireMember } from "@/lib/auth/member";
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
  const [link, stats, history, problems] = await Promise.all([
    client
      .from("gfg_links")
      .select("username,status,control_verified,email_verified")
      .eq("member_id", member.id)
      .maybeSingle(),
    client
      .from("gfg_stats")
      .select("score,solved,difficulty,fetched_at,status,last_error")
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
  ]);
  return {
    member,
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
