import { canonicalUsername } from "@/lib/auth/domain";
import { parseGfgSnapshot } from "./parse";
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
  return parseGfgSnapshot(name, await profile.json(), await problems.json());
}
