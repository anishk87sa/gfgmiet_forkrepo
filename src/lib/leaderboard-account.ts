import {getMember} from "@/lib/auth/member";
import {adminClient} from "@/lib/supabase/admin";
import type {LeaderboardAccount} from "./types";

export async function getLeaderboardAccount(order:"score"|"solved"):Promise<LeaderboardAccount>{
 try{
  const member=await getMember();
  if(!member)return{kind:"guest"};
  if(member.is_admin)return{kind:"organizer"};
  const client=adminClient();
  const [link,stats,rank]=await Promise.all([
   client.from("gfg_links").select("status,control_verified,email_verified").eq("member_id",member.id).maybeSingle(),
   client.from("gfg_stats").select("score").eq("member_id",member.id).maybeSingle(),
   client.from("leaderboard_entries").select("score_rank,solved_rank").eq("member_id",member.id).maybeSingle(),
  ]);
  if(link.error||stats.error||rank.error)throw new Error();
  const verified=link.data?.status==="approved"&&link.data.control_verified&&link.data.email_verified;
  return{kind:"member",connection:verified?"verified":!link.data?"unlinked":link.data.status==="rejected"?"rejected":"pending",publicVisible:member.public_visible,hasSnapshot:!!stats.data,rank:member.public_visible&&rank.data?Number(order==="score"?rank.data.score_rank:rank.data.solved_rank):null};
 }catch{return{kind:"unavailable"};}
}
