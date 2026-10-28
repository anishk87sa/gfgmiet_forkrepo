import {beforeEach, expect, test, vi} from "vitest";
const mocks=vi.hoisted(()=>({ready:true,oauth:vi.fn(),exchange:vi.fn(),signOut:vi.fn(),admit:vi.fn(),member:vi.fn()}));
vi.mock("@/lib/config",()=>({authReady:()=>mocks.ready,siteUrl:()=>"https://gfgmiet.vercel.app"}));
vi.mock("@/lib/supabase/server",()=>({serverClient:async()=>({auth:{signInWithOAuth:mocks.oauth,exchangeCodeForSession:mocks.exchange,signOut:mocks.signOut}})}));
vi.mock("@/lib/auth/member",()=>({admitMember:mocks.admit,getMember:mocks.member}));
import {GET as signIn} from "@/app/auth/sign-in/route";
import {GET as callback} from "@/app/auth/callback/route";
import {MembershipUnavailableError} from "@/lib/auth/errors";
import {AuthApiError,AuthRetryableFetchError} from "@supabase/supabase-js";
beforeEach(()=>{vi.clearAllMocks();mocks.ready=true;mocks.member.mockResolvedValue(null);mocks.oauth.mockResolvedValue({data:{url:"https://accounts.google.com/o/oauth2/auth"},error:null});mocks.exchange.mockResolvedValue({error:null});mocks.admit.mockResolvedValue(undefined);});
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
test("expired code cannot admit a member",async()=>{mocks.exchange.mockResolvedValue({error:new AuthApiError("expired",400,"bad_code_verifier")});const r=await callback(new Request("https://gfgmiet.vercel.app/auth/callback?code=expired"));expect(mocks.admit).not.toHaveBeenCalled();expect(new URL(r.headers.get("location")!).searchParams.get("error")).toBe("verification");});

test("an existing active member reaches the safe destination without starting Google again",async()=>{
 mocks.member.mockResolvedValue({id:"existing",active:true,is_admin:false});
 const r=await signIn(new Request("https://gfgmiet.vercel.app/auth/sign-in?next=/profile"));
 expect(r.headers.get("location")).toBe("https://gfgmiet.vercel.app/profile");
 expect(mocks.oauth).not.toHaveBeenCalled();
 expect(r.headers.get("cache-control")).toBe("private, no-store");
});

test("an unavailable session check does not restart OAuth or claim verification failed",async()=>{
 mocks.member.mockRejectedValue(new Error("Membership service is temporarily unavailable."));
 const r=await signIn(new Request("https://gfgmiet.vercel.app/auth/sign-in?next=/learning"));
 expect(new URL(r.headers.get("location")!).searchParams.get("error")).toBe("unavailable");
 expect(mocks.oauth).not.toHaveBeenCalled();
});

test("temporary admission infrastructure failure preserves the exchanged session for retry",async()=>{
 mocks.admit.mockRejectedValue(new MembershipUnavailableError());
 const r=await callback(new Request("https://gfgmiet.vercel.app/auth/callback?code=test-code&next=/profile"));
 expect(new URL(r.headers.get("location")!).searchParams.get("error")).toBe("unavailable");
 expect(mocks.signOut).not.toHaveBeenCalled();
 expect(r.headers.get("cache-control")).toBe("private, no-store");
});
test("a temporary provider exchange outage is not labelled failed verification",async()=>{
 mocks.exchange.mockResolvedValue({error:new AuthRetryableFetchError("private diagnostic",503)});
 const r=await callback(new Request("https://gfgmiet.vercel.app/auth/callback?code=test-code&next=/learning"));
 expect(new URL(r.headers.get("location")!).searchParams.get("error")).toBe("unavailable");
 expect(mocks.admit).not.toHaveBeenCalled();
 expect(mocks.signOut).not.toHaveBeenCalled();
});
