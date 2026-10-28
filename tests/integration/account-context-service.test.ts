import {beforeEach,expect,test,vi} from "vitest";
const m=vi.hoisted(()=>({member:vi.fn(),reads:vi.fn(),tables:{} as Record<string,{data:unknown;error:unknown}>}));
vi.mock("@/lib/auth/member",()=>({getMember:m.member}));
vi.mock("@/lib/supabase/admin",()=>({adminClient:()=>({from:(table:string)=>{m.reads(table);const q={select:()=>q,eq:()=>q,maybeSingle:async()=>m.tables[table]};return q;}})}));
import {GET as session} from "@/app/api/member/session/route";
import {getLeaderboardAccount} from "@/lib/leaderboard-account";
beforeEach(()=>{vi.clearAllMocks();m.member.mockResolvedValue({id:"private-unit-id",is_admin:false,public_visible:false,active:true});m.tables={gfg_links:{data:{status:"approved",control_verified:true,email_verified:true},error:null},gfg_stats:{data:{score:26},error:null},leaderboard_entries:{data:{score_rank:1,solved_rank:2},error:null}};});
test("public navigation exposes only the current authenticated boolean with no-store",async()=>{
 const response=await session();expect(await response.json()).toEqual({authenticated:true});expect(response.headers.get("cache-control")).toBe("private, no-store");
});
test("temporary account failures return503 without a false guest or raw diagnostic",async()=>{
 m.member.mockRejectedValue(new Error("private unit diagnostic"));const response=await session();
 expect(response.status).toBe(503);expect(await response.json()).toEqual({message:"Account status is temporarily unavailable."});
 expect(await getLeaderboardAccount("score")).toEqual({kind:"unavailable"});
});
test("private verified students remain connected and have no public rank claim",async()=>{
 expect(await getLeaderboardAccount("score")).toEqual({kind:"member",connection:"verified",publicVisible:false,hasSnapshot:true,rank:null});
});
test("both verification checks are required for connected guidance",async()=>{
 m.tables.gfg_links.data={status:"approved",control_verified:true,email_verified:false};
 expect(await getLeaderboardAccount("score")).toMatchObject({kind:"member",connection:"pending"});
});
test("organizers are identified before any student-data query",async()=>{
 m.member.mockResolvedValue({id:"private-unit-id",is_admin:true,active:true});expect(await getLeaderboardAccount("score")).toEqual({kind:"organizer"});expect(m.reads).not.toHaveBeenCalled();
});
test("a failed GFG lookup is unavailable rather than unlinked",async()=>{
 m.tables.gfg_links={data:null,error:{message:"private diagnostic"}};expect(await getLeaderboardAccount("score")).toEqual({kind:"unavailable"});
});
