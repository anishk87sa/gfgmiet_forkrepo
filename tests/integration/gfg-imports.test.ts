import { beforeAll, beforeEach, afterAll, test, expect } from "vitest";
import { testDatabase, seedStudent, studentId } from "../helpers/database";
import type { PGlite } from "@electric-sql/pglite";
let db: PGlite;
const adminId = "10000000-0000-4000-8000-000000000002",
  snapshot = {
    username: "student",
    score: 12,
    solved: 2,
    difficulty: { Easy: 1, Medium: 1 },
    complete: true,
    problems: [
      { slug: "two-sum", title: "Two Sum", difficulty: "Easy" },
      { slug: "reverse-list", title: "Reverse List", difficulty: "Medium" },
    ],
  };
beforeAll(async () => {
  db = await testDatabase();
}, 30000);
afterAll(async () => {
  await db?.close();
});
beforeEach(async () => {
  await db.exec("truncate auth.users cascade");
  await seedStudent(db);
  await db.query("insert into auth.users values($1,'organizer@example.com')", [
    adminId,
  ]);
  await db.query(
    "insert into public.members(id,display_name,is_admin)values($1,'Organizer',true)",
    [adminId],
  );
});
async function submit() {
  return (
    await db.query<{ r: { id: string } }>(
      "select public.submit_gfg_import($1,'student','2026-01-01',$2)r",
      [studentId, snapshot],
    )
  ).rows[0].r;
}
async function review(id: string, actor = adminId, decision = "approved") {
  return db.query(
    "select public.review_gfg_import($1,$2,$3,'Verified against student GFG profile')",
    [actor, id, decision],
  );
}
test("student import stays out of rankings until a current organizer approves the exact complete snapshot", async () => {
  const c = await submit();
  expect((await db.query("select * from public.gfg_stats")).rows).toHaveLength(
    0,
  );
  expect(
    (await db.query("select * from public.leaderboard_entries")).rows,
  ).toHaveLength(0);
  await review(c.id);
  expect(
    (
      await db.query<{ score: number; solved: number; source: string }>(
        "select score,solved,source from public.gfg_stats",
      )
    ).rows[0],
  ).toEqual({ score: 12, solved: 2, source: "verified_import" });
  expect(
    (
      await db.query<{ source: string }>(
        "select source from public.leaderboard_entries",
      )
    ).rows[0].source,
  ).toBe("verified_import");
  expect(
    (
      await db.query<{ payload: null }>(
        "select payload from private.gfg_imports",
      )
    ).rows[0].payload,
  ).toBeNull();
  await expect(review(c.id)).rejects.toThrow(/changed|reviewed|pending/i);
});
test("baseline absence and changed links prevent stale import approval", async () => {
  const c = await submit();
  await db.query(
    "insert into public.gfg_stats(member_id,score,solved)values($1,50,3)",
    [studentId],
  );
  await expect(review(c.id)).rejects.toThrow(/changed/i);
  await db.query("delete from public.gfg_stats");
  await db.query(
    "update public.gfg_links set requested_at=now() where member_id=$1",
    [studentId],
  );
  await expect(review(c.id)).rejects.toThrow(/changed/i);
});
test("ordinary members cannot approve or query private imports directly", async () => {
  const c = await submit();
  await expect(review(c.id, studentId)).rejects.toThrow(/admin/i);
  await db.exec("set role authenticated");
  try {
    await expect(
      db.query("select * from private.gfg_imports"),
    ).rejects.toThrow();
    await expect(
      db.query(
        "select public.review_gfg_import($1,$2,'approved','Unauthorized browser approval')",
        [adminId, c.id],
      ),
    ).rejects.toThrow();
  } finally {
    await db.exec("reset role");
  }
});
test("import cooldown survives review and expired payloads are cleared", async () => {
  const c = await submit();
  await review(c.id, adminId, "rejected");
  await expect(submit()).rejects.toThrow(/30 minutes/i);
  await db.query(
    "update private.gfg_imports set submitted_at=now()-interval '31 minutes'",
  );
  await submit();
  await db.query(
    "update private.gfg_imports set expires_at=now()-interval '1 minute'",
  );
  await db.exec("select public.cleanup_gfg_imports()");
  expect(
    (
      await db.query<{ status: string; payload: null }>(
        "select status,payload from private.gfg_imports",
      )
    ).rows[0],
  ).toEqual({ status: "expired", payload: null });
});

test("matching-email verification is required independently of a typed handle", async () => {
  await db.query(
    "update public.gfg_links set email_verified=false where member_id=$1",
    [studentId],
  );
  await expect(submit()).rejects.toThrow(/verified/i);
  expect((await db.query("select * from public.gfg_stats")).rows).toHaveLength(
    0,
  );
});
