import { test, expect } from "vitest";
import { fetchGfgSnapshot } from "@/lib/gfg/source";
test.skipIf(process.env.GFG_LIVE_SMOKE !== "1")(
  "real public GFG endpoint returns a consistent complete snapshot",
  async () => {
    const snapshot = await fetchGfgSnapshot(
      "charlie03",
      AbortSignal.timeout(15000),
    );
    expect(snapshot.score).toBeGreaterThanOrEqual(0);
    expect(snapshot.problems.length).toBeGreaterThan(0);
    expect(snapshot.complete).toBe(true);
    expect(snapshot.username).toBe("charlie03");
  },
  20000,
);
