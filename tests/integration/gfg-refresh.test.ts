import {beforeAll,afterAll,test,expect} from "vitest";
import {testDatabase,seedStudent,studentId} from "../helpers/database";
import type {PGlite} from "@electric-sql/pglite";
let db:PGlite;
beforeAll(async()=>{db=await testDatabase();await seedStudent(db);},30000);
afterAll(async()=>{await db?.close();});
test("a persistent versioned lease prevents duplicate claims and reports cooldown",async()=>{
 const first=await db.query<{token:string,next_allowed_at:string}>("select * from public.claim_gfg_refresh($1,'student','2026-01-01')",[studentId]);
 expect(first.rows[0].token).toBeTruthy();const again=await db.query<{token:string,next_allowed_at:string}>("select * from public.claim_gfg_refresh($1,'student','2026-01-01')",[studentId]);expect(again.rows[0].token).toBeNull();expect(again.rows[0].next_allowed_at).toBeTruthy();
});
test("an old refresh cannot save or poison a relinked account",async()=>{
 const lease=(await db.query<{token:string}>("select token from public.refresh_leases where member_id=$1",[studentId])).rows[0].token;
 await db.query("update public.gfg_links set username='new_student',requested_at=now() where member_id=$1",[studentId]);
 await expect(db.query("select public.commit_gfg_refresh($1,$2,'student','2026-01-01',10,0,'{}','[]')",[studentId,lease])).rejects.toThrow(/changed|current/i);
 const r=await db.query<{fail_gfg_refresh:boolean}>("select public.fail_gfg_refresh($1,$2,'student','2026-01-01','old failure')",[studentId,lease]);expect(r.rows[0].fail_gfg_refresh).toBe(false);
});
