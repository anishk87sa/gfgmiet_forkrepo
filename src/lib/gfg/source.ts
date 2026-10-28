import { canonicalUsername } from "@/lib/auth/domain";
import { parseGfgSnapshot } from "./parse";
async function boundedJson(response:Response,maxBytes:number){
 if(!response.headers.get("content-type")?.includes("application/json"))throw new Error("GFG response format changed. Your saved progress is safe.");
 if(Number(response.headers.get("content-length")||0)>maxBytes)throw new Error("GFG response is too large. Your saved progress is safe.");
 const reader=response.body?.getReader();if(!reader)throw new Error("GFG returned an empty response.");
 const chunks:Uint8Array[]=[];let size=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>maxBytes){await reader.cancel();throw new Error("GFG response is too large. Your saved progress is safe.");}chunks.push(value);}}finally{reader.releaseLock();}
 const bytes=new Uint8Array(size);let at=0;for(const chunk of chunks){bytes.set(chunk,at);at+=chunk.length;}
 try{return JSON.parse(new TextDecoder().decode(bytes));}catch{throw new Error("GFG response format changed. Your saved progress is safe.");}
}
export async function fetchGfgSnapshot(username: string, signal: AbortSignal) {
  const name = canonicalUsername(username);
  const timed = AbortSignal.any([signal, AbortSignal.timeout(8000)]);
  const [profile, problems] = await Promise.all([
    fetch(
      `https://authapi.geeksforgeeks.org/api-get/user-profile-info/?handle=${encodeURIComponent(name)}&article_count=false&redirect=true`,
      {
        headers: { Accept: "application/json" },
        signal: timed,
        cache: "no-store",
      },
    ),
    fetch(
      "https://practiceapi.geeksforgeeks.org/api/v1/user/problems/submissions/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          handle: name,
          requestType: "",
          year: "",
          month: "",
        }),
        signal: timed,
        cache: "no-store",
      },
    ),
  ]);
  if (!profile.ok || !problems.ok)
    throw new Error(
      profile.status === 400
        ? "GFG profile not found or not public."
        : "GFG is temporarily unavailable. Your saved progress is safe.",
    );
  const [info,list]=await Promise.all([boundedJson(profile,256*1024),boundedJson(problems,8*1024*1024)]);
  return parseGfgSnapshot(name, info, list);
}
