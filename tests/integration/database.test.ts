import { beforeAll, afterAll, test, expect } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
const db = new PGlite();
beforeAll(async () => {
  await db.exec(
    `create schema auth; create role anon; create role authenticated; create role service_role bypassrls; create role supabase_auth_admin; create table auth.users(id uuid primary key,email text); create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$; grant usage on schema auth to authenticated; grant execute on function auth.uid() to authenticated;`,
  );
  await db.exec(
    await readFile(
      "supabase/migrations/20261022175243_initial_membership.sql",
      "utf8",
    ),
  );
  await db.exec(
    await readFile(
      "supabase/migrations/20261022181218_practice_and_settings.sql",
      "utf8",
    ),
  );
  await db.exec(
    await readFile(
      "supabase/migrations/20261022182711_private_admin_allowlist.sql",
      "utf8",
    ),
  );
}, 30000);
beforeAll(async () => {
  await db.exec(
    await readFile(
      "supabase/migrations/20261022183816_review_integrity.sql",
      "utf8",
    ),
  );
});
afterAll(() => db.close());
test("private admin admission is configured without exposing the allowlist", async () => {
  const exists = await db.query<{ ok: boolean }>(
    "select to_regclass('private.admin_allowlist') is not null as ok",
  );
  expect(exists.rows[0].ok).toBe(true);
  await db.exec(
    "insert into private.admin_allowlist values ('private-admin@example.com')",
  );
  const allowed = await db.query<{ result: object }>(
    "select private.before_user_created($1::jsonb) result",
    [JSON.stringify({ user: { email: "private-admin@example.com" } })],
  );
  expect(allowed.rows[0].result).toEqual({});
  await db.exec("set role anon");
  try {
    await expect(
      db.query("select * from private.admin_allowlist"),
    ).rejects.toThrow();
  } finally {
    await db.exec("reset role");
  }
});
test("database admission hook is installed and rejects non-MIET signups", async () => {
  const check = await db.query<{ exists: boolean }>(
    `select to_regprocedure('private.before_user_created(jsonb)') is not null as exists`,
  );
  expect(check.rows[0].exists).toBe(true);
  const reject = await db.query<{ result: { error: { http_code: number } } }>(
    `select private.before_user_created($1::jsonb) as result`,
    [JSON.stringify({ user: { email: "student@evil.com" } })],
  );
  expect(reject.rows[0].result.error.http_code).toBe(403);
  const accept = await db.query<{ result: object }>(
    `select private.before_user_created($1::jsonb) as result`,
    [JSON.stringify({ user: { email: "student@miet.ac.in" } })],
  );
  expect(accept.rows[0].result).toEqual({});
});
test("RLS blocks cross-member reads and client score writes", async () => {
  await db.exec(
    `insert into auth.users values ('00000000-0000-4000-8000-000000000001','one@miet.ac.in'),('00000000-0000-4000-8000-000000000002','two@miet.ac.in'); insert into public.members(id,display_name) values ('00000000-0000-4000-8000-000000000001','One'),('00000000-0000-4000-8000-000000000002','Two'); set role authenticated; set request.jwt.claim.sub='00000000-0000-4000-8000-000000000001';`,
  );
  try {
    const rows = await db.query<{ display_name: string }>(
      "select display_name from public.members",
    );
    expect(rows.rows.map((x) => x.display_name)).toEqual(["One"]);
    await expect(
      db.exec(`update public.members set is_admin=true`),
    ).rejects.toThrow();
    await expect(
      db.exec(
        `insert into public.gfg_stats(member_id,score,solved) values ('00000000-0000-4000-8000-000000000001',999,999)`,
      ),
    ).rejects.toThrow();
  } finally {
    await db.exec("reset role;");
  }
});
test("anonymous leaderboard cannot expose internal IDs or college email", async () => {
  await db.exec("set role anon;");
  try {
    expect(
      (
        await db.query(
          "select display_name,username,score,solved from public.leaderboard_entries",
        )
      ).rows,
    ).toEqual([]);
    await expect(
      db.query("select member_id from public.leaderboard_entries"),
    ).rejects.toThrow();
    await expect(db.query("select * from public.members")).rejects.toThrow();
  } finally {
    await db.exec("reset role;");
  }
});
test("trusted statistics produce competition ranks and opt-out removes cached projection rows", async () => {
  await db.exec(
    `insert into auth.users select ('00000000-0000-4000-8000-'||lpad(i::text,12,'0'))::uuid,'test'||i||'@miet.ac.in' from generate_series(3,6)i; insert into public.members(id,display_name,public_visible) select id,'Test '||right(id::text,1),true from auth.users where right(id::text,1)::integer>=3; insert into public.gfg_links(member_id,username,control_verified,email_verified,status) select id,'test_'||right(id::text,1),true,true,'approved' from public.members where public_visible; insert into public.gfg_stats(member_id,score,solved) select id,case right(id::text,1) when '3' then 100 when '6' then 50 else 90 end,10 from public.members where public_visible; select private.rebuild_leaderboard();`,
  );
  expect(
    (
      await db.query<{ score_rank: number }>(
        "select score_rank::integer from public.leaderboard_entries order by score desc,username",
      )
    ).rows.map((x) => x.score_rank),
  ).toEqual([1, 2, 2, 4]);
  await db.query("select public.set_member_settings($1,$2,$3)", [
    "00000000-0000-4000-8000-000000000003",
    "Updated",
    false,
  ]);
  expect(
    (
      await db.query(
        `select username from public.leaderboard_entries where username='test_3'`,
      )
    ).rows,
  ).toEqual([]);
});
test("compact snapshot saves exact solved sets beyond 1000 and refresh lease is persistent", async () => {
  const problems = Array.from({ length: 1201 }, (_, i) => ({
    slug: `problem-${i}`,
    title: `Problem ${i}`,
    difficulty: "Easy",
  }));
  await db.query("select public.store_snapshot($1,$2,$3,$4,$5,$6)", [
    "00000000-0000-4000-8000-000000000004",
    "test_4",
    1201,
    1201,
    JSON.stringify({ Easy: 1201 }),
    JSON.stringify(problems),
  ]);
  const size = await db.query<{ n: number }>(
    "select cardinality(problem_ids) n from public.member_solved where member_id=$1",
    ["00000000-0000-4000-8000-000000000004"],
  );
  expect(size.rows[0].n).toBe(1201);
  await db.exec(
    `set role authenticated; set request.jwt.claim.sub='00000000-0000-4000-8000-000000000004';`,
  );
  try {
    expect(
      (
        await db.query("select * from public.get_solved_page($1,1200)", [
          "00000000-0000-4000-8000-000000000004",
        ])
      ).rows,
    ).toHaveLength(1);
    expect(
      (
        await db.query("select * from public.get_solved_page($1,0)", [
          "00000000-0000-4000-8000-000000000005",
        ])
      ).rows,
    ).toHaveLength(0);
  } finally {
    await db.exec("reset role");
  }
  const first = await db.query<{ claimed: boolean }>(
    "select public.claim_refresh($1) claimed",
    ["00000000-0000-4000-8000-000000000004"],
  );
  expect(first.rows[0].claimed).toBe(true);
  const second = await db.query<{ claimed: boolean }>(
    "select public.claim_refresh($1) claimed",
    ["00000000-0000-4000-8000-000000000004"],
  );
  expect(second.rows[0].claimed).toBe(false);
});
test("stale review requests cannot approve a different profile link", async () => {
  const id = "00000000-0000-4000-8000-000000000006",
    admin = "00000000-0000-4000-8000-000000000001";
  await db.query("update public.members set is_admin=true where id=$1", [
    admin,
  ]);
  await db.query(
    "update public.gfg_links set username='changed_6',status='pending',control_verified=false,email_verified=false where member_id=$1",
    [id],
  );
  await expect(
    db.query("select public.review_link($1,$2,$3,$4,$5,$6,$7,$8)", [
      admin,
      id,
      "approved",
      true,
      true,
      "Reviewed account settings",
      "test_6",
      new Date().toISOString(),
    ]),
  ).rejects.toThrow(/changed|current|stale/i);
});
test("lower totals preserve last-good history and unapproved relinks reject snapshots", async () => {
  const id = "00000000-0000-4000-8000-000000000004";
  await expect(
    db.query("select public.store_snapshot($1,$2,$3,$4,$5,$6)", [
      id,
      "test_4",
      0,
      0,
      "{}",
      "[]",
    ]),
  ).rejects.toThrow(/decreased/i);
  expect(
    (
      await db.query<{ solved: number }>(
        "select solved from public.gfg_stats where member_id=$1",
        [id],
      )
    ).rows[0].solved,
  ).toBe(1201);
  await db.query(
    "update public.gfg_links set status='pending' where member_id=$1",
    [id],
  );
  await expect(
    db.query("select public.store_snapshot($1,$2,$3,$4,$5,$6)", [
      id,
      "test_4",
      1300,
      0,
      "{}",
      "[]",
    ]),
  ).rejects.toThrow(/current|verified|approved/i);
});
