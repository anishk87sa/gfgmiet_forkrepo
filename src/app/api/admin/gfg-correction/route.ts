import {memberForm} from "@/lib/auth/form";
import {prepareCorrection,applyCorrection} from "@/lib/gfg/corrections";
export async function POST(request:Request){return memberForm(request,"/admin",async(member,data)=>{
 if(!member.is_admin)throw new Error("Admin access is required.");
 if(data.get("action")==="prepare"){const id=String(data.get("memberId")||"");if(!/^[a-f0-9-]{36}$/.test(id))throw new Error("Use a valid member reference.");await prepareCorrection(member,id);}
 else if(data.get("action")==="apply"){const id=String(data.get("candidateId")||"");if(!/^[a-f0-9-]{36}$/.test(id)||data.get("confirm")!=="on")throw new Error("Please confirm the reviewed correction.");await applyCorrection(member,id,String(data.get("reason")||""));}
 else throw new Error("Use a valid correction action.");
 });}
