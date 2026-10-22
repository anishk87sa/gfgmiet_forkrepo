export function budgetState(bytes: number) {
  return {
    warning: bytes >= 350_000_000,
    allowGrowth: Number.isFinite(bytes) && bytes >= 0 && bytes < 400_000_000,
  };
}
export async function runBoundedBatch<T>(
  items: T[],
  work: (item: T) => Promise<void>,
  deadline: number,
): Promise<{ processed: number; failed: number }> {
  let next = 0,
    processed = 0,
    failed = 0;
  async function worker() {
    while (next < Math.min(items.length, 100) && Date.now() < deadline) {
      const item = items[next++];
      processed++;
      try {
        await work(item);
      } catch {
        failed++;
      }
    }
  }
  await Promise.all([worker(), worker()]);
  return { processed, failed };
}
