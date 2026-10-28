import {beforeEach,expect,test,vi} from "vitest";
const m=vi.hoisted(()=>({member:vi.fn(),rpc:vi.fn(),link:vi.fn()}));
vi.mock("@/lib/auth/member",()=>({getMember:m.member}));
vi.mock("@/lib/supabase/admin",()=>({adminClient:()=>{const q={select:()=>q,eq:()=>q,maybeSingle:m.link};return{rpc:m.rpc,from:()=>q};}}));
vi.mock("@/lib/config",()=>({siteUrl:()=>"https://gfgmiet.vercel.app"}));
vi.mock("next/cache",()=>({revalidateTag:vi.fn()}));
import {POST as link} from "@/app/api/gfg/link/route";
import {POST as settings} from "@/app/api/member/settings/route";
const form=(path:string,data:Record<string,string>)=>new Request('https://gfgmiet.vercel.app'+path,{method:"POST",headers:{origin:"https://gfgmiet.vercel.app","content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams(data)});
beforeEach(()=>{vi.clearAllMocks();m.member.mockResolvedValue({id:"unit",is_admin:true,active:true});m.rpc.mockResolvedValue({error:null});m.link.mockResolvedValue({data:null,error:null});});
test("private organizers cannot claim a student GFG link",async()=>{
 const r=await link(form('/api/gfg/link',{username:"unit_student"}));
 expect(m.rpc).not.toHaveBeenCalled();expect(new URL(r.headers.get("location")!).searchParams.get("error")).toMatch(/student account/);
});
test("organizer settings cannot turn on public student ranking visibility",async()=>{
 await settings(form('/api/member/settings',{displayName:"Unit organizer",visible:"on"}));
 expect(m.rpc).toHaveBeenCalledWith("set_member_settings",{p_member:"unit",p_name:"Unit organizer",p_visible:false});
});
test("student link requests still use the verified member identity and ordinary review path",async()=>{
 m.member.mockResolvedValue({id:"student-unit",is_admin:false,active:true});
 await link(form('/api/gfg/link',{username:"unit_student"}));
 expect(m.rpc).toHaveBeenCalledWith("link_profile",{p_member:"student-unit",p_username:"unit_student"});
});
test.each(["approved","pending"])("resubmitting the same %s handle never resets verification or stored progress",async(status)=>{
 m.member.mockResolvedValue({id:"student-unit",is_admin:false,active:true});m.link.mockResolvedValue({data:{username:"unit_student",status},error:null});
 await link(form('/api/gfg/link',{username:"https://www.geeksforgeeks.org/profile/unit_student"}));
 expect(m.rpc).not.toHaveBeenCalled();
});
test("an unavailable existing-link check cannot overwrite the saved connection",async()=>{
 m.member.mockResolvedValue({id:"student-unit",is_admin:false,active:true});m.link.mockResolvedValue({data:null,error:{message:"private diagnostic"}});
 const r=await link(form('/api/gfg/link',{username:"unit_student"}));expect(m.rpc).not.toHaveBeenCalled();
 expect(new URL(r.headers.get("location")!).searchParams.get("error")).not.toContain("private diagnostic");
});
