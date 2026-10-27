import { PGlite } from "@electric-sql/pglite";
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { performance } from "node:perf_hooks";
const db = new PGlite();
await db.exec(
  `create schema auth; create role anon; create role authenticated; create role service_role bypassrls; create role supabase_auth_admin; create table auth.users(id uuid primary key,email text); create function auth.uid()returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;grant usage on schema auth to authenticated;grant execute on function auth.uid()to authenticated;`,
);
for (const path of (await readdir("supabase/migrations"))
  .filter((x) => x.endsWith(".sql"))
  .sort())
  await db.exec(await readFile(`supabase/migrations/${path}`, "utf8"));
await db.exec(`insert into auth.users select ('00000000-0000-4000-8000-'||lpad(i::text,12,'0'))::uuid,'synthetic'||i||'@miet.ac.in' from generate_series(1,5000)i;
insert into public.members(id,display_name,public_visible)select id,'Synthetic '||right(id::text,6),true from auth.users;
insert into public.gfg_links(member_id,username,status,control_verified,email_verified)select id,'synthetic_'||right(id::text,6),'approved',true,true from auth.users;
insert into public.gfg_stats(member_id,score,solved)select id,(right(id::text,6)::integer%500)*3,1000 from auth.users;
insert into public.problem_catalog(slug,title,difficulty)select 'problem-'||i,'Synthetic Problem '||i,'Easy' from generate_series(1,20000)i;
insert into public.member_solved(member_id,problem_ids)select id,array(select ((x+right(id::text,6)::integer)%20000)+1 from generate_series(1,1000)x)from auth.users;
select private.rebuild_leaderboard();analyze;`);
await db.exec(`insert into public.learning_progress(member_id,milestone_id)select id,'capacity-milestone-'||n from auth.users cross join generate_series(1,40)n;
insert into public.member_bookmarks(member_id,resource_id)select id,'capacity-resource-'||n from auth.users cross join generate_series(1,20)n;
insert into public.metric_history(member_id,day,score,solved)select id,current_date-n,100,1000 from auth.users cross join generate_series(1,30)n;`);
const problems = Array.from({ length: 20000 }, (_, i) => {
  const h = (n: number) =>
    createHash("sha256").update(`${i}:${n}`).digest("hex");
  return {
    slug: (h(0) + h(1)).slice(0, 110),
    title: (h(2) + h(3) + h(4) + h(5)).slice(0, 200),
    difficulty: "Easy",
  };
});
let candidateBytes = 0;
for (let i = 1; i <= 20; i++) {
  const id = `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`,
    username = `synthetic_${String(i).padStart(6, "0")}`,
    snapshot = {
      username,
      score: 10000,
      solved: 20000,
      complete: true,
      problems,
      difficulty: { Easy: 20000 },
      fetchedAt: new Date().toISOString(),
    };
  const payload = JSON.stringify(snapshot);
  candidateBytes = Buffer.byteLength(payload);
  if (candidateBytes > 8388608)
    throw new Error("Fixture exceeds correction cap");
  await db.query(
    `insert into private.gfg_correction_candidates(member_id,username,requested_at,baseline_fetched_at,baseline_score,baseline_solved,payload,expires_at)select m.id,l.username,l.requested_at,s.fetched_at,s.score,s.solved,$2::jsonb,now()+interval '15 minutes' from public.members m join public.gfg_links l on l.member_id=m.id join public.gfg_stats s on s.member_id=m.id where m.id=$1`,
    [id, payload],
  );
}
await db.exec("analyze");
const candidateCount = await db.query<{ n: number }>(
  "select count(*)::int n from private.gfg_correction_candidates",
);
if (candidateCount.rows[0].n !== 20)
  throw new Error("Correction fixture missing");
const learningCounts = await db.query<{ progress: number; bookmarks: number }>(
  "select (select count(*) from public.learning_progress)::int progress,(select count(*) from public.member_bookmarks)::int bookmarks",
);
if (
  learningCounts.rows[0].progress !== 200000 ||
  learningCounts.rows[0].bookmarks !== 100000
)
  throw new Error("Expanded learning fixture missing");
const size = await db.query<{ bytes: number }>(
  `select pg_database_size(current_database())::bigint bytes`,
);
const bytes = Number(size.rows[0].bytes);
if (bytes >= 300000000) throw new Error(`Storage target exceeded: ${bytes}`);
const ranks = await db.query<{ n: number }>(
  `select count(*)::integer n from public.leaderboard_entries`,
);
if (ranks.rows[0].n !== 5000) throw new Error("Ranking truncated");
const sql = `select display_name,username,score,solved,score_rank,solved_rank,updated_at from public.leaderboard_entries order by score desc,solved desc,username limit 50`;
const rows = await db.query(sql);
const payload = Buffer.byteLength(JSON.stringify(rows.rows));
if (payload >= 30000) throw new Error("Public payload budget exceeded");
const times: number[] = [];
const writeTimes: number[] = [];
let errors = 0;
const start = performance.now();
const end = start + 60_000;
// One embedded PostgreSQL connection queues these requests. This is a local query benchmark, not a hosted load claim.
await Promise.all([
  ...Array.from({ length: 100 }, async () => {
    while (performance.now() < end) {
      const t = performance.now();
      try {
        const result = await db.query(sql);
        if (result.rows.length !== 50) errors++;
      } catch {
        errors++;
      }
      times.push(performance.now() - t);
    }
  }),
  (async () => {
    for (let i = 1; i <= 20; i++) {
      const id = `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`;
      const t = performance.now();
      try {
        await db.query(
          "select public.set_learning_progress($1,'capacity-contention',true)",
          [id],
        );
        await db.query(
          "select public.set_learning_progress($1,'capacity-contention',false)",
          [id],
        );
        await db.query(
          "update public.gfg_stats set score=score+1 where member_id=$1",
          [id],
        );
        await db.query("select private.rebuild_leaderboard()");
      } catch {
        errors++;
      }
      writeTimes.push(performance.now() - t);
    }
  })(),
]);
times.sort((a, b) => a - b);
const p95 = times[Math.floor(times.length * 0.95)];
if (errors || p95 >= 1000)
  throw new Error(`Reader target failed: ${errors} errors, p95 ${p95}`);
await mkdir("docs/verification", { recursive: true });
const report = `# Local free-tier capacity experiment\n\n5,000 synthetic registered members; 20,000 shared problem definitions; 1,000 current solved IDs per member; 30 history days/member; 40 completion rows and 20 bookmarks/member. 20 pending correction candidates with 20,000 bounded problems each (${candidateBytes.toLocaleString()} UTF-8 JSON bytes per candidate, incompressible hash-based labels). Learning identifiers are sizing fixtures, not published catalog entries.\n\nNo synthetic users were created in hosted Supabase.\n\n- Local PostgreSQL engine: PGlite 0.5.11 (single embedded WASM connection).\n- Measured database footprint: ${bytes.toLocaleString()} bytes (${(bytes / 1024 / 1024).toFixed(2)} MiB), including the local fixture auth table; hosted Supabase has additional auth/system overhead.\n- Ranked members: 5,000, verified without a 1,000-row API default.\n- First 50-row public payload: ${payload} bytes before compression.\n- 100 simultaneous local queued SQL readers over 60 seconds (${times.length} completed queries): ${errors} errors, p50 ${times[Math.floor(times.length * 0.5)].toFixed(1)} ms, p95 ${p95.toFixed(1)} ms, total ${(performance.now() - start).toFixed(1)} ms.\n\nMixed queued workload:20 score-write/rank-rebuild groups and40 idempotent learning writes during the read run; slowest group ${Math.max(...writeTimes).toFixed(1)}ms including the embedded queue. This is one connection, not independent PostgreSQL lock contention.\n\nThese results verify this dataset and local SQL model. They do not establish hosted Supabase shared-CPU performance, sustained HTTP traffic, 3,000 concurrent sign-ins, a complete hosted Auth schema size or a service-level guarantee. Hosted smoke checks are recorded separately. The registration target is 3,000+, subject to measured storage and usage budgets.\n`;
await writeFile("docs/verification/video-redesign-capacity.md", report);
console.log(report);
await db.close();
