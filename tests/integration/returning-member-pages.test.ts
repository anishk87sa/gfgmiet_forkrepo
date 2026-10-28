import {beforeEach,expect,test,vi} from "vitest";
const m=vi.hoisted(()=>({member:vi.fn(),redirect:vi.fn((url:string)=>{throw new Error(`redirect:${url}`);})}));
vi.mock("@/lib/auth/member",()=>({getMember:m.member}));
vi.mock("next/navigation",()=>({redirect:m.redirect}));
vi.mock("@/lib/config",()=>({authReady:()=>true}));
import SignIn from "@/app/sign-in/page";
import Join from "@/app/join/page";
import {renderToStaticMarkup} from "react-dom/server";
beforeEach(()=>{vi.clearAllMocks();m.member.mockResolvedValue({id:"returning",active:true,is_admin:false});});
test("returning members bypass the sign-in page and keep the safe destination",async()=>{
 await expect(SignIn({searchParams:Promise.resolve({next:"/profile"})})).rejects.toThrow("redirect:/profile");
});
test("returning members never see the join-again page",async()=>{
 await expect(Join({searchParams:Promise.resolve({})})).rejects.toThrow("redirect:/dashboard");
});
test("returning-member redirects reject external destinations",async()=>{
 await expect(SignIn({searchParams:Promise.resolve({next:"//example.invalid"})})).rejects.toThrow("redirect:/dashboard");
});
test.each([SignIn,Join])("an unavailable account check renders retry without reconnect or raw diagnostics",async(Page)=>{
 m.member.mockRejectedValue(new Error("private diagnostic should not escape"));
 const html=renderToStaticMarkup(await Page({searchParams:Promise.resolve({})}));
 expect(html).toContain("Retry account check");
 expect(html).not.toContain("Continue with college Google");
 expect(html).not.toContain("private diagnostic should not escape");
});
