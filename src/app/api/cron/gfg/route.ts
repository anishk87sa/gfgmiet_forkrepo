import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";
import { adminClient } from "@/lib/supabase/admin";
import { gfgSyncEnabled } from "@/lib/gfg/contracts";
import { refreshMember } from "@/lib/gfg/store";
import { budgetState, runBoundedBatch } from "@/lib/capacity";
import type { Member } from "@/lib/types";
export const maxDuration = 60;
export async function GET(request: Request) {
  const actual = Buffer.from(request.headers.get("authorization") || ""),
    expected = Buffer.from(`Bearer ${process.env.CRON_SECRET || ""}`);
  if (
    !process.env.CRON_SECRET ||
    actual.length !== expected.length ||
    !timingSafeEqual(actual, expected)
  )
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    const admin = adminClient();
    const cleanup=await admin.rpc("cleanup_gfg_corrections");if(cleanup.error)throw cleanup.error;
    const importCleanup=await admin.rpc("cleanup_gfg_imports");if(importCleanup.error)throw importCleanup.error;
    if(!gfgSyncEnabled())return NextResponse.json({processed:0,reason:"GFG sync awaiting setup."});
    const usage = await admin.rpc("database_usage_bytes");
    if (usage.error) throw usage.error;
    const budget = budgetState(Number(usage.data));
    if (!budget.allowGrowth)
      return NextResponse.json({
        processed: 0,
        reason: "Background growth paused at storage budget.",
        warning: true,
      });
    const current = await admin.rpc("get_job_cursor");
    if (current.error) throw current.error;
    let candidates = await admin.rpc("next_refresh_candidates", {
      p_after: current.data,
    });
    if (candidates.error) throw candidates.error;
    if (!candidates.data.length && current.data)
      candidates = await admin.rpc("next_refresh_candidates", {
        p_after: null,
      });
    if (candidates.error) throw candidates.error;
    const list = candidates.data as (Omit<Member, "id"> & {
      member_id: string;
    })[];
    const result = await runBoundedBatch(
      list,
      async (m) => {
        const outcome=await refreshMember({ ...m, id: m.member_id });
        if(outcome.status==="unavailable"||outcome.status==="blocked")throw new Error(outcome.message);
      },
      Date.now() + 40000,
    );
    const cursor = result.processed
      ? list[result.processed - 1].member_id
      : null;
    const save = await admin.rpc("set_job_cursor", { p_after: cursor });
    if (save.error) throw save.error;
    revalidateTag("leaderboard", { expire: 0 });
    return NextResponse.json({
      ...result,
      nextCursor: cursor,
      warning: budget.warning,
    });
  } catch {
    return NextResponse.json(
      { error: "Background sync is temporarily unavailable." },
      { status: 503 },
    );
  }
}
