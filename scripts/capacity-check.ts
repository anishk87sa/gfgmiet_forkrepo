import { PGlite } from "@electric-sql/pglite";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { performance } from "node:perf_hooks";
const db = new PGlite();
await db.exec(
  `create schema auth; create role anon; create role authenticated; create role service_role bypassrls; create role supabase_auth_admin; create table auth.users(id uuid primary key,email text); create function auth.uid()returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;grant usage on schema auth to authenticated;grant execute on function auth.uid()to authenticated;`,
);
for (const path of [
  "20261022175243_initial_membership.sql",
  "20261022181218_practice_and_settings.sql",
  "20261022181757_capacity_controls.sql",
  "20261022182711_private_admin_allowlist.sql",
  "20261022183816_review_integrity.sql",
])
  await db.exec(await readFile(`supabase/migrations/${path}`, "utf8"));
await db.exec(`insert into auth.users select ('00000000-0000-4000-8000-'||lpad(i::text,12,'0'))::uuid,'synthetic'||i||'@miet.ac.in' from generate_series(1,5000)i;
insert into public.members(id,display_name,public_visible)select id,'Synthetic '||right(id::text,6),true from auth.users;
insert into public.gfg_links(member_id,username,status,control_verified,email_verified)select id,'synthetic_'||right(id::text,6),'approved',true,true from auth.users;
insert into public.gfg_stats(member_id,score,solved)select id,(right(id::text,6)::integer%500)*3,1000 from auth.users;
insert into public.problem_catalog(slug,title,difficulty)select 'problem-'||i,'Synthetic Problem '||i,'Easy' from generate_series(1,20000)i;
insert into public.member_solved(member_id,problem_ids)select id,array(select ((x+right(id::text,6)::integer)%20000)+1 from generate_series(1,1000)x)from auth.users;
select private.rebuild_leaderboard();analyze;`);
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
let errors = 0;
const start = performance.now();
const end = start + 60_000;
// One embedded PostgreSQL connection queues these requests. This is a local query benchmark, not a hosted load claim.
await Promise.all(
  Array.from({ length: 100 }, async () => {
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
);
times.sort((a, b) => a - b);
const p95 = times[Math.floor(times.length * 0.95)];
if (errors || p95 >= 1000)
  throw new Error(`Reader target failed: ${errors} errors, p95 ${p95}`);
await mkdir("docs/verification", { recursive: true });
const report = `# Local free-tier capacity experiment\n\n5,000 synthetic registered members; 20,000 shared problem definitions; 1,000 current solved IDs per member. No synthetic users were created in hosted Supabase.\n\n- Local PostgreSQL engine: PGlite 0.5.11 (single embedded WASM connection).\n- Measured database footprint: ${bytes.toLocaleString()} bytes (${(bytes / 1024 / 1024).toFixed(2)} MiB), including the local fixture auth table; hosted Supabase has additional auth/system overhead.\n- Ranked members: 5,000, verified without a 1,000-row API default.\n- First 50-row public payload: ${payload} bytes before compression.\n- 100 simultaneous local queued SQL readers over 60 seconds (${times.length} completed queries): ${errors} errors, p50 ${times[Math.floor(times.length * 0.5)].toFixed(1)} ms, p95 ${p95.toFixed(1)} ms, total ${(performance.now() - start).toFixed(1)} ms.\n\nThese results verify this dataset and local SQL model. They do not establish hosted Supabase shared-CPU performance, sustained HTTP traffic, 3,000 concurrent sign-ins, a complete hosted Auth schema size or a service-level guarantee. Hosted smoke checks are recorded separately. The registration target is 3,000+, subject to measured storage and usage budgets.\n`;
await writeFile("docs/verification/capacity.md", report);
console.log(report);
await db.close();
