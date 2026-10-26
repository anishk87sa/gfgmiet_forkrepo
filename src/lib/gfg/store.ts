import {adminClient} from "@/lib/supabase/admin";
import {fetchGfgSnapshot} from "./source";
import {gfgSyncEnabled,type LinkVersion,type SyncResult} from "./contracts";
import type {GfgSnapshot,Member} from "@/lib/types";
export async function saveGfgSnapshot(memberId:string,snapshot:GfgSnapshot,lease:{token:string;version:LinkVersion}){
 if(!snapshot.complete)throw new Error("GFG did not return the complete problem list. Saved progress was retained.");
 const {error}=await adminClient().rpc("commit_gfg_refresh",{p_member:memberId,p_token:lease.token,p_requested_at:lease.version.requestedAt,p_username:snapshot.username,p_score:snapshot.score,p_solved:snapshot.solved,p_difficulty:snapshot.difficulty,p_problems:snapshot.problems});
 if(error)throw new Error(error.message.includes("decreased")?"GFG totals decreased. Saved progress was retained; organizer review is required.":"Could not save the updated GFG snapshot. Reload and retry.");
}
export async function refreshMember(member:Member):Promise<SyncResult>{
 const base={lastSyncedAt:null,nextAllowedAt:null};
 if(!gfgSyncEnabled())return {...base,status:"blocked",message:"GFG sync is awaiting setup. Your saved progress is safe."};
 const admin=adminClient();
 const [{data:link,error},{data:stats}]=await Promise.all([admin.from("gfg_links").select("username,status,control_verified,email_verified,requested_at").eq("member_id",member.id).maybeSingle(),admin.from("gfg_stats").select("fetched_at").eq("member_id",member.id).maybeSingle()]);
 const state={...base,lastSyncedAt:stats?.fetched_at||null};
 if(error||!link||link.status!=="approved"||!link.control_verified||!link.email_verified)return {...state,status:"blocked",code:"verification",message:"Please complete GFG profile verification before syncing."};
 const {data:rows,error:leaseError}=await admin.rpc("claim_gfg_refresh",{p_member:member.id,p_username:link.username,p_requested_at:link.requested_at});
 if(leaseError||!rows?.[0])return {...state,status:"unavailable",message:"Could not start a profile refresh. Reload and retry."};
 const lease=rows[0],nextAllowedAt=lease.next_allowed_at;
 if(!lease.token)return {...state,nextAllowedAt,status:"cooldown",message:"Your saved progress is shown. Refresh is available every30 minutes."};
 try{
 const snapshot=await fetchGfgSnapshot(link.username,AbortSignal.timeout(15000));
 await saveGfgSnapshot(member.id,snapshot,{token:lease.token,version:{username:link.username,requestedAt:link.requested_at}});
 return {status:"updated",lastSyncedAt:snapshot.fetchedAt,nextAllowedAt,message:"Your latest GFG progress is ready."};
 }catch(e){
 const note=e instanceof Error?e.message:"GFG is temporarily unavailable. Your saved progress is safe.";
 await admin.rpc("fail_gfg_refresh",{p_member:member.id,p_token:lease.token,p_username:link.username,p_requested_at:link.requested_at,p_note:note});
 return {...state,nextAllowedAt,status:"unavailable",message:note};
 }
}
