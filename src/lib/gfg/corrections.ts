import {adminClient} from "@/lib/supabase/admin";
import type {Member} from "@/lib/types";
import {fetchGfgSnapshot} from "./source";
import {gfgSyncEnabled} from "./contracts";
export type CorrectionPreview={id:string;memberId:string;username:string;oldScore:number;newScore:number;oldSolved:number;newSolved:number;expiresAt:string};
function organizer(member:Member){if(!member.active||!member.is_admin)throw new Error("Admin access is required.");}
function correctionError(message:string){return new Error(message.includes("changed")?"Profile data changed. Fetch a new comparison.":message.includes("expired")?"This correction expired. Fetch a new comparison.":message.includes("capacity")||message.includes("budget")?"This correction queue is at its storage limit. Retry after an organizer clears it.":"Could not prepare or apply the correction. Reload and retry.");}
export async function prepareCorrection(admin:Member,memberId:string):Promise<CorrectionPreview>{
 organizer(admin);if(!gfgSyncEnabled())throw new Error("GFG sync is awaiting setup.");
 const client=adminClient();const {data:link,error}=await client.from("gfg_links").select("username,requested_at,status,control_verified,email_verified").eq("member_id",memberId).maybeSingle();
 if(error||!link||link.status!=="approved"||!link.control_verified||!link.email_verified)throw new Error("Profile verification is required before correction.");
 const snapshot=await fetchGfgSnapshot(link.username,AbortSignal.timeout(15000));if(!snapshot.complete)throw new Error("GFG did not return a complete snapshot. Saved progress was retained.");
 const result=await client.rpc("prepare_gfg_correction",{p_admin:admin.id,p_member:memberId,p_username:link.username,p_requested_at:link.requested_at,p_snapshot:snapshot});if(result.error)throw correctionError(result.error.message);return result.data as CorrectionPreview;
}
export async function applyCorrection(admin:Member,candidateId:string,reason:string){organizer(admin);const {error}=await adminClient().rpc("apply_gfg_correction",{p_admin:admin.id,p_candidate:candidateId,p_reason:reason});if(error)throw correctionError(error.message);}
export async function getCorrections(admin:Member):Promise<CorrectionPreview[]>{organizer(admin);const {data,error}=await adminClient().rpc("list_gfg_corrections",{p_admin:admin.id});if(error)throw correctionError(error.message);return data||[];}
