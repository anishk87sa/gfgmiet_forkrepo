import { test, expect, vi, afterEach } from "vitest";
import { parseGfgSnapshot } from "@/lib/gfg/parse";
const profile = { data: { score: 12, total_problems_solved: 2 } };
const submissions = {
  status: "success",
  result: {
    Easy: { one: { slug: "two-sum", pname: "Two Sum" } },
    Medium: { two: { slug: "reverse-list", pname: "Reverse a List" } },
  },
};
test("public GFG payload becomes validated metrics and solved problems", () => {
  const p = parseGfgSnapshot("student", profile, submissions);
  expect(p.score).toBe(12);
  expect(p.problems.map((x) => x.slug)).toEqual(["two-sum", "reverse-list"]);
  expect(p.difficulty).toEqual({
    School: 0,
    Basic: 0,
    Easy: 1,
    Medium: 1,
    Hard: 0,
  });
  expect(p.complete).toBe(true);
});
test("incomplete lists are identified without inventing history", () => {
  expect(
    parseGfgSnapshot(
      "student",
      { data: { score: "12", total_problems_solved: 3 } },
      submissions,
    ).complete,
  ).toBe(false);
});
test("negative metrics, unknown schema and oversized problem sets fail", () => {
  expect(() =>
    parseGfgSnapshot(
      "student",
      { data: { score: -1, total_problems_solved: 2 } },
      submissions,
    ),
  ).toThrow();
  expect(() => parseGfgSnapshot("student", {}, {})).toThrow();
  expect(() =>
    parseGfgSnapshot("student", profile, {
      result: { Easy: { one: { slug: "bad?url=1", pname: "Bad" } } },
    }),
  ).toThrow();
});

import {fetchGfgSnapshot} from "@/lib/gfg/source";
afterEach(()=>vi.unstubAllGlobals());
test("upstream HTML and declared or streamed oversized bodies are rejected", async()=>{
 for(const mode of ["html","declared","streamed"]){
  vi.stubGlobal("fetch",vi.fn(async()=>mode==="html"?new Response("<html>challenge</html>",{headers:{"content-type":"text/html"}}):mode==="declared"?new Response("{}",{headers:{"content-type":"application/json","content-length":"999999999"}}):new Response(new ReadableStream({start(c){c.enqueue(new Uint8Array(270000));c.close();}}),{headers:{"content-type":"application/json"}})));
  await expect(fetchGfgSnapshot("student",AbortSignal.timeout(1000))).rejects.toThrow(/response|large|format/i);
 }
});
test("rate-limited upstream response keeps the saved-data error actionable",async()=>{
 vi.stubGlobal("fetch",vi.fn(async()=>new Response("",{status:429})));
 await expect(fetchGfgSnapshot("student",AbortSignal.timeout(1000))).rejects.toThrow(/temporarily|rate/i);
});
