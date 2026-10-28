import {beforeEach,expect,test,vi} from "vitest";
const mocks=vi.hoisted(()=>({member:vi.fn(),remove:vi.fn()}));
vi.mock("@/lib/auth/member",()=>({getMember:mocks.member}));
vi.mock("@/lib/member-delete",()=>({deleteMembership:mocks.remove}));
vi.mock("@/lib/config",()=>({siteUrl:()=>"https://gfgmiet.vercel.app"}));
vi.mock("next/cache",()=>({revalidateTag:vi.fn()}));
import {POST} from "@/app/api/member/delete/route";
const request=(confirmed=true)=>new Request("https://gfgmiet.vercel.app/api/member/delete",{method:"POST",headers:{origin:"https://gfgmiet.vercel.app","content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams(confirmed?{confirm:"on"}:{})});
beforeEach(()=>{vi.clearAllMocks();mocks.member.mockResolvedValue({id:"active-student",active:true});mocks.remove.mockResolvedValue(undefined);});
test("failed deletion returns the active member to settings with visible failure feedback",async()=>{
 mocks.remove.mockRejectedValue(new Error("Could not remove your membership."));
 const result=await POST(request());const location=new URL(result.headers.get("location")!);
 expect(location.pathname).toBe("/settings");expect(location.searchParams.get("error")).toBe("Could not remove your membership.");
});
test("missing deletion confirmation remains visible in settings without deleting",async()=>{
 const result=await POST(request(false));const location=new URL(result.headers.get("location")!);
 expect(mocks.remove).not.toHaveBeenCalled();expect(location.pathname).toBe("/settings");expect(location.searchParams.get("error")).toMatch(/confirm/);
});
test("successful deletion still returns to the public join page",async()=>{
 const result=await POST(request());const location=new URL(result.headers.get("location")!);
 expect(mocks.remove).toHaveBeenCalledWith("active-student");expect(location.pathname).toBe("/join");expect(location.searchParams.get("saved")).toBe("1");
});
