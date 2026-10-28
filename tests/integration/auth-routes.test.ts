import {beforeEach, expect, test, vi} from "vitest";
const mocks=vi.hoisted(()=>({ready:true,oauth:vi.fn(),exchange:vi.fn(),signOut:vi.fn(),admit:vi.fn()}));
vi.mock("@/lib/config",()=>({authReady:()=>mocks.ready,siteUrl:()=>"https://gfgmiet.vercel.app"}));
vi.mock("@/lib/supabase/server",()=>({serverClient:async()=>({auth:{signInWithOAuth:mocks.oauth,exchangeCodeForSession:mocks.exchange,signOut:mocks.signOut}})}));
vi.mock("@/lib/auth/member",()=>({admitMember:mocks.admit}));
import {GET as signIn} from "@/app/auth/sign-in/route";
import {GET as callback} from "@/app/auth/callback/route";
beforeEach(()=>{vi.clearAllMocks();mocks.ready=true;mocks.oauth.mockResolvedValue({data:{url:"https://accounts.google.com/o/oauth2/auth"},error:null});mocks.exchange.mockResolvedValue({error:null});mocks.admit.mockResolvedValue(undefined);});
test("OAuth preserves an allowlisted return destination and permits private admin account selection",async()=>{
 await signIn(new Request("https://gfgmiet.vercel.app/auth/sign-in?next=/profile"));
 const options=mocks.oauth.mock.calls[0][0].options;
 const target=new URL(options.redirectTo);
 expect(target.origin).toBe("https://gfgmiet.vercel.app");expect(target.pathname).toBe("/auth/callback");expect(target.searchParams.get("next")).toBe("/profile");
 expect(options.queryParams).toEqual({prompt:"select_account"});
});
test("setup disabled does not start provider auth and keeps the retry destination",async()=>{
 mocks.ready=false;const r=await signIn(new Request("https://gfgmiet.vercel.app/auth/sign-in?next=/learning"));
 expect(mocks.oauth).not.toHaveBeenCalled();const u=new URL(r.headers.get("location")!);expect(u.searchParams.get("error")).toBe("setup");expect(u.searchParams.get("next")).toBe("/learning");expect(r.headers.get("cache-control")).toBe("private, no-store");
});
test("callback admits the real session before redirecting to the safe destination",async()=>{
 const r=await callback(new Request("https://gfgmiet.vercel.app/auth/callback?code=test-code&next=/profile"));expect(mocks.admit).toHaveBeenCalledOnce();expect(r.headers.get("location")).toBe("https://gfgmiet.vercel.app/profile");expect(r.headers.get("cache-control")).toBe("private, no-store");
});
test("denied or inactive membership signs out and never redirects into the workspace",async()=>{
 mocks.admit.mockRejectedValue(new Error("Use your verified MIET Google account."));const r=await callback(new Request("https://gfgmiet.vercel.app/auth/callback?code=test-code&next=/admin"));expect(mocks.signOut).toHaveBeenCalledOnce();expect(new URL(r.headers.get("location")!).pathname).toBe("/sign-in");
});
test.each(["?error=access_denied&next=//evil.com","?next=/profile","?code=expired&error=access_denied"])("cancelled/missing callbacks are local and safe: %s",async(q)=>{
 const r=await callback(new Request("https://gfgmiet.vercel.app/auth/callback"+q));expect(new URL(r.headers.get("location")!).origin).toBe("https://gfgmiet.vercel.app");expect(mocks.admit).not.toHaveBeenCalled();
});
test("expired code cannot admit a member",async()=>{mocks.exchange.mockResolvedValue({error:{message:"expired"}});await callback(new Request("https://gfgmiet.vercel.app/auth/callback?code=expired"));expect(mocks.admit).not.toHaveBeenCalled();});
