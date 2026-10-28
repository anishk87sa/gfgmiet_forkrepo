import {afterEach,expect,test,vi} from "vitest";
import {unstable_doesMiddlewareMatch} from "next/experimental/testing/server";
import {NextRequest} from "next/server";
vi.mock("@supabase/ssr",()=>({createServerClient:(_url:string,_key:string,options:{cookieOptions:{httpOnly:boolean;secure:boolean;path:string;sameSite:string};cookies:{setAll:(values:{name:string;value:string;options:unknown}[])=>void}})=>({auth:{getUser:async()=>{options.cookies.setAll([{name:"sb-unit-refresh",value:"rotated-test-value",options:options.cookieOptions}]);return{data:{user:null},error:null};}}})}));
import {config,proxy} from "@/proxy";
afterEach(()=>vi.unstubAllEnvs());
test.each(["/leaderboard","/leaderboard?order=solved","/join","/sign-in?next=%2Fprofile","/profile"])("session cookies refresh before optional/private account rendering: %s",url=>{
 expect(unstable_doesMiddlewareMatch({config,nextConfig:{},url})).toBe(true);
});
test.each(["/","/courses","/_next/static/app.js"])("anonymous static surfaces avoid the auth proxy: %s",url=>{
 expect(unstable_doesMiddlewareMatch({config,nextConfig:{},url})).toBe(false);
});
test("a rotated cookie reaches both the rendered request and browser with private caching",async()=>{
 vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL","https://unit-test.invalid");vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY","unit-public-key");vi.stubEnv("NODE_ENV","production");
 const request=new NextRequest("https://gfgmiet.vercel.app/leaderboard",{headers:{cookie:"sb-unit-refresh=old-test-value"}});
 const response=await proxy(request);
 expect(request.cookies.get("sb-unit-refresh")?.value).toBe("rotated-test-value");
 expect(response.cookies.get("sb-unit-refresh")?.value).toBe("rotated-test-value");
 expect(response.headers.get("set-cookie")).toMatch(/HttpOnly/i);
 expect(response.headers.get("set-cookie")).toMatch(/Secure/i);
 expect(response.headers.get("cache-control")).toBe("private, no-store");
});

