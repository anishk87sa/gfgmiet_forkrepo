import type { GfgSnapshot, Problem } from "@/lib/types";
function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("GFG returned an unrecognized response.");
  return value as Record<string, unknown>;
}
function count(value: unknown): number {
  if (
    (typeof value !== "number" && typeof value !== "string") ||
    !/^\d+$/.test(String(value))
  )
    throw new Error("GFG returned an invalid score.");
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n > 100000000)
    throw new Error("GFG metric is out of range.");
  return n;
}
export function parseGfgSnapshot(
  username: string,
  profile: unknown,
  submissions: unknown,
): GfgSnapshot {
  const data = record(record(profile).data),
    result = record(record(submissions).result);
  const score = count(data.score),
    solved = count(data.total_problems_solved);
  const difficulty: Record<string, number> = {
    School: 0,
    Basic: 0,
    Easy: 0,
    Medium: 0,
    Hard: 0,
  };
  const unique = new Map<string, Problem>();
  for (const [level, items] of Object.entries(result)) {
    if (!Object.hasOwn(difficulty, level))
      throw new Error("GFG difficulty format changed.");
    for (const item of Object.values(record(items))) {
      const p = record(item);
      if (
        typeof p.slug !== "string" ||
        !/^[a-zA-Z0-9_-]{1,150}$/.test(p.slug) ||
        typeof p.pname !== "string" ||
        !p.pname.trim() ||
        p.pname.length > 250
      )
        throw new Error("GFG problem data is invalid.");
      if (!unique.has(p.slug)) {
        unique.set(p.slug, {
          slug: p.slug,
          title: p.pname,
          difficulty: level as Problem["difficulty"],
        });
        difficulty[level]++;
      }
      if (unique.size > 20000)
        throw new Error(
          "Profile history exceeds the supported free storage budget.",
        );
    }
  }
  return {
    username,
    score,
    solved,
    difficulty,
    problems: [...unique.values()],
    fetchedAt: new Date().toISOString(),
    complete: unique.size === solved,
  };
}
