import {createClient} from "@supabase/supabase-js";
import {backendConfigured} from "./config";
import {canonicalUsername} from "./auth/domain";
import type {PublicLeaderboardRow,Page} from "./types";
type Order="score"|"solved";
type Cursor={order:Order;a:number;b:number;u:string};
const fields="display_name,username,score,solved,score_rank,solved_rank,updated_at,source";
export function decodeLeaderboardCursor(cursor:string|null,order:Order):Cursor|null{
 if(!cursor)return null;
 try{if(cursor.length>500)throw new Error();const c=JSON.parse(Buffer.from(cursor,"base64url").toString());if(!c||c.order!==order||!Number.isSafeInteger(c.a)||!Number.isSafeInteger(c.b)||c.a<0||c.b<0||c.a>100000000||c.b>100000000||typeof c.u!=="string"||!/^[a-z0-9_-]{2,50}$/.test(c.u))throw new Error();return c;}catch{throw new Error("Invalid page cursor.");}
}
function publicClient(cached:boolean){
 if(!backendConfigured())throw new Error("Leaderboard service is being configured.");
 return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{auth:{persistSession:false},global:{fetch:(input,init)=>fetch(input,{...init,...(cached?{cache:"force-cache",next:{revalidate:60,tags:["leaderboard"]}}:{cache:"no-store"})})}});
}
export async function getLeaderboard(order:Order,cursor:string|null):Promise<Page<PublicLeaderboardRow>>{
 const last=decodeLeaderboardCursor(cursor,order),primary=order==="score"?"score":"solved",secondary=order==="score"?"solved":"score";
 let query=publicClient(true).from("leaderboard_entries").select(fields).order(primary,{ascending:false}).order(secondary,{ascending:false}).order("username").limit(51);
 if(last)query=query.or(`${primary}.lt.${last.a},and(${primary}.eq.${last.a},${secondary}.lt.${last.b}),and(${primary}.eq.${last.a},${secondary}.eq.${last.b},username.gt.${last.u})`);
 const {data,error}=await query;if(error)throw new Error("Leaderboard is temporarily unavailable.");
 const items=(data||[]).slice(0,50)as PublicLeaderboardRow[],end=items.at(-1),dates=items.map(x=>x.updated_at).sort();
 return {items,nextCursor:data&&data.length>50&&end?Buffer.from(JSON.stringify({order,a:end[primary],b:end[secondary],u:end.username})).toString("base64url"):null,oldestUpdatedAt:dates[0]||null,latestUpdatedAt:dates.at(-1)||null};
}
export async function getPublicComparison(handles:string[]):Promise<PublicLeaderboardRow[]>{
 if(handles.length<1||handles.length>2)throw new Error("Select at most two public profiles.");
 const names=[...new Set(handles.map(canonicalUsername))];
 const {data,error}=await publicClient(false).from("leaderboard_entries").select(fields).in("username",names).limit(2);
 if(error)throw new Error("Comparison is temporarily unavailable.");return(data||[])as PublicLeaderboardRow[];
}
