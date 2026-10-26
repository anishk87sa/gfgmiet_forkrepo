import {PGlite} from "@electric-sql/pglite";
import {readFile,readdir} from "node:fs/promises";
export async function testDatabase(){
 const db=new PGlite();
 await db.exec(`create schema auth; create role anon; create role authenticated; create role service_role bypassrls; create role supabase_auth_admin; create table auth.users(id uuid primary key,email text); create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$; grant usage on schema auth to authenticated; grant execute on function auth.uid() to authenticated;`);
 for(const file of (await readdir("supabase/migrations")).filter(x=>x.endsWith(".sql")).sort()) await db.exec(await readFile("supabase/migrations/"+file,"utf8"));
 return db;
}
export const studentId="10000000-0000-4000-8000-000000000001";
export async function seedStudent(db:PGlite,id=studentId){await db.query("insert into auth.users values($1,'student@miet.ac.in')",[id]);await db.query("insert into public.members(id,display_name,public_visible)values($1,'Student',true)",[id]);await db.query("insert into public.gfg_links(member_id,username,status,control_verified,email_verified,requested_at)values($1,'student','approved',true,true,'2026-01-01')",[id]);}
