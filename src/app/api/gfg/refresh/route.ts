import {NextResponse} from "next/server";
import {revalidateTag} from "next/cache";
import {getMember} from "@/lib/auth/member";
import {requireOrigin} from "@/lib/auth/mutation";
import {siteUrl} from "@/lib/config";
import {refreshMember} from "@/lib/gfg/store";
export async function POST(request:Request){
 const json=request.headers.get("accept")?.includes("application/json");
 const headers={"Cache-Control":"private, no-store"};
 try{requireOrigin(request);}catch{return NextResponse.json({message:"This request is not allowed."},{status:403,headers});}
 try{
 const member=await getMember();
 if(!member)return json?NextResponse.json({message:"Sign in to sync your GFG profile."},{status:401,headers}):NextResponse.redirect(new URL("/sign-in",siteUrl()),303);
 let target="/dashboard";
 if(!json){const form=await request.formData();if(form.get("returnTo")==="/profile")target="/profile";}
 const result=await refreshMember(member);if(result.status==="updated")revalidateTag("leaderboard",{expire:0});
 if(!json){const url=new URL(target,siteUrl());url.searchParams.set(result.status==="updated"?"saved":"error",result.status==="updated"?"1":result.message);return NextResponse.redirect(url,{status:303,headers});}
 const status=result.status==="updated"?200:result.status==="cooldown"?429:result.code==="verification"?403:503;
 return NextResponse.json(result,{status,headers:{...headers,...(status===429&&result.nextAllowedAt?{"Retry-After":String(Math.max(1,Math.ceil((Date.parse(result.nextAllowedAt)-Date.now())/1000)))}:{})}});
 }catch{return NextResponse.json({message:"This request could not be completed."},{status:503,headers});}
}
