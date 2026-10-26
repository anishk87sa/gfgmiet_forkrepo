import { NextResponse } from "next/server";
import { serverClient } from "@/lib/supabase/server";
import { authReady, siteUrl } from "@/lib/config";
import { safeReturnPath } from "@/lib/auth/domain";
export async function GET(request: Request) {
 const next=safeReturnPath(new URL(request.url).searchParams.get("next"));
 const retry=(error:string)=>{const url=new URL("/sign-in",siteUrl());url.searchParams.set("error",error);url.searchParams.set("next",next);return NextResponse.redirect(url,{headers:{"Cache-Control":"private, no-store"}});};
 if(!authReady())return retry("setup");
 const client=await serverClient();if(!client)return retry("setup");
 const callback=new URL("/auth/callback",siteUrl());callback.searchParams.set("next",next);
 const {data,error}=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:callback.toString(),queryParams:{prompt:"select_account"}}});
 if(error||!data.url)return retry("provider");
 return NextResponse.redirect(data.url,{headers:{"Cache-Control":"private, no-store"}});
}
