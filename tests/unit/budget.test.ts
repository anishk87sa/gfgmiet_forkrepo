import { test, expect } from "vitest";
import { budgetState, runBoundedBatch } from "@/lib/capacity";
test("storage warnings precede the free limit and background growth stops at 80%", () => {
  expect(budgetState(100_000_000)).toEqual({
    warning: false,
    allowGrowth: true,
  });
  expect(budgetState(350_000_000)).toEqual({
    warning: true,
    allowGrowth: true,
  });
  expect(budgetState(400_000_000)).toEqual({
    warning: true,
    allowGrowth: false,
  });
});
test("batch enforces concurrency and never attempts more than the configured cap", async () => {
  let active = 0,
    peak = 0,
    calls = 0;
  const result = await runBoundedBatch(
    Array.from({ length: 120 }, (_, i) => i),
    async () => {
      calls++;
      active++;
      peak = Math.max(peak, active);
      await new Promise((r) => setTimeout(r, 1));
      active--;
    },
    Date.now() + 5000,
  );
  expect(calls).toBe(100);
  expect(peak).toBeLessThanOrEqual(2);
  expect(result.processed).toBe(100);
});
test("expired batch deadline prevents upstream work", async () => {
  let calls = 0;
  const result = await runBoundedBatch(
    [1, 2],
    async () => {
      calls++;
    },
    Date.now() - 1,
  );
  expect(calls).toBe(0);
  expect(result.processed).toBe(0);
});
