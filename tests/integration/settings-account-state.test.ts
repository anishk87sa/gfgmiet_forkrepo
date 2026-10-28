import {beforeEach,expect,test,vi} from "vitest";
import {createElement,Fragment,type ReactNode} from "react";
import {renderToStaticMarkup} from "react-dom/server";
const m=vi.hoisted(()=>({member:vi.fn(),link:vi.fn(),imports:vi.fn()}));
vi.mock("@/lib/auth/member",()=>({requireMember:m.member}));
vi.mock("@/lib/supabase/server",()=>({serverClient:async()=>{const q={select:()=>q,eq:()=>q,maybeSingle:m.link};return{from:()=>q};}}));
vi.mock("@/lib/gfg/imports",()=>({getImportStatus:m.imports}));
vi.mock("@/components/workspace/shell",()=>({WorkspaceShell:({children}:{children:ReactNode})=>createElement(Fragment,null,children)}));
import Settings from "@/app/settings/page";
beforeEach(()=>{vi.clearAllMocks();m.member.mockResolvedValue({id:"unit",display_name:"Unit member",is_admin:false,public_visible:false,active:true});m.link.mockResolvedValue({data:null,error:null});m.imports.mockResolvedValue(null);});
test("a failed link lookup never offers a fresh verification request or false pending checks",async()=>{
 m.link.mockResolvedValue({data:null,error:{message:"private diagnostic"}});
 const html=renderToStaticMarkup(await Settings({searchParams:Promise.resolve({})}));
 expect(html).toContain("Connection unavailable");expect(html).not.toContain("Request verification");
 expect(html).not.toContain("Complete profile control and matching-email verification");
 expect(html).not.toContain("private diagnostic");
});
test("organizer settings do not offer student GFG linking or public ranking opt-in",async()=>{
 m.member.mockResolvedValue({id:"unit",display_name:"Unit organizer",is_admin:true,public_visible:false,active:true});
 const html=renderToStaticMarkup(await Settings({searchParams:Promise.resolve({})}));
 expect(html).not.toContain("Your GFG connection");expect(html).not.toContain("Include my verified profile on the public leaderboard");
 expect(m.link).not.toHaveBeenCalled();expect(m.imports).not.toHaveBeenCalled();
});
test("approved status alone never claims both GFG verification checks passed",async()=>{
 m.link.mockResolvedValue({data:{username:"unit_student",status:"approved",control_verified:true,email_verified:false},error:null});
 const html=renderToStaticMarkup(await Settings({searchParams:Promise.resolve({})}));
 expect(html).not.toContain("Verified connection");
 expect(html).toContain("Awaiting organizer review");
});
