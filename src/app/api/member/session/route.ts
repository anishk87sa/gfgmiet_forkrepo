import {NextResponse} from "next/server";
import {getMember} from "@/lib/auth/member";
export const dynamic="force-dynamic";
export async function GET(){
 const headers={"Cache-Control":"private, no-store"};
 try{return NextResponse.json({authenticated:!!(await getMember())},{headers});}
 catch{return NextResponse.json({message:"Account status is temporarily unavailable."},{status:503,headers});}
}
