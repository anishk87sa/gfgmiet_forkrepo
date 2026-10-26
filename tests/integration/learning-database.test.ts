import { beforeAll, beforeEach, afterAll, test, expect } from "vitest";
import { testDatabase, studentId } from "../helpers/database";
import type { PGlite } from "@electric-sql/pglite";
let db: PGlite;
const second = "10000000-0000-4000-8000-000000000002";
beforeAll(async () => {
  db = await testDatabase();
}, 30000);
afterAll(async () => {
  await db?.close();
});
beforeEach(async () => {
  await db.exec("truncate auth.users cascade");
  for (const id of [studentId, second]) {
    await db.query("insert into auth.users values($1,'learner@miet.ac.in')", [
      id,
    ]);
    await db.query(
      "insert into public.members(id,display_name)values($1,'Learner')",
      [id],
    );
  }
});
test("progress and bookmarks are idempotent, owner-scoped and never change GFG stats", async () => {
  await db.query(
    "select public.set_learning_progress($1,'dsa-foundations-arrays',true)",
    [studentId],
  );
  await db.query(
    "select public.set_learning_progress($1,'dsa-foundations-arrays',true)",
    [studentId],
  );
  await db.query("select public.set_learning_bookmark($1,'cs50',true)", [
    studentId,
  ]);
  expect(
    (await db.query("select * from public.learning_progress")).rows,
  ).toHaveLength(1);
  await db.exec(`set role authenticated;set request.jwt.claim.sub='${second}'`);
  try {
    expect(
      (await db.query("select * from public.learning_progress")).rows,
    ).toHaveLength(0);
    await expect(
      db.query(
        "insert into public.learning_progress(member_id,milestone_id)values($1,'forged')",
        [second],
      ),
    ).rejects.toThrow();
  } finally {
    await db.exec("reset role");
  }
  expect((await db.query("select * from public.gfg_stats")).rows).toHaveLength(
    0,
  );
  await db.query(
    "select public.set_learning_progress($1,'dsa-foundations-arrays',false)",
    [studentId],
  );
  expect(
    (await db.query("select * from public.learning_progress")).rows,
  ).toHaveLength(0);
});
test("atomic import deduplicates and cascades with membership deletion", async () => {
  await db.query("select public.import_learning_state($1,$2,$3)", [
    studentId,
    ["one", "one", "two"],
    ["cs50", "cs50"],
  ]);
  expect(
    (await db.query("select * from public.learning_progress")).rows,
  ).toHaveLength(2);
  expect(
    (await db.query("select * from public.member_bookmarks")).rows,
  ).toHaveLength(1);
  await db.query("select public.remove_membership($1)", [studentId]);
  expect(
    (await db.query("select * from public.learning_progress")).rows,
  ).toHaveLength(0);
  expect(
    (await db.query("select * from public.member_bookmarks")).rows,
  ).toHaveLength(0);
});
test("inactive members and oversized import arrays cannot write learning state", async () => {
  await db.query("update public.members set active=false where id=$1", [
    studentId,
  ]);
  await expect(
    db.query("select public.set_learning_progress($1,'one',true)", [studentId]),
  ).rejects.toThrow(/active/i);
  await expect(
    db.query("select public.import_learning_state($1,$2,$3)", [
      second,
      Array.from({ length: 129 }, (_, i) => "step-" + i),
      [],
    ]),
  ).rejects.toThrow(/limit|bound/i);
  expect(
    (await db.query("select * from public.learning_progress")).rows,
  ).toHaveLength(0);
});
