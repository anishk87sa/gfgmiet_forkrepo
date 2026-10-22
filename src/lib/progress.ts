export type DailyMetric = { day: string; score: number; solved: number };
export function progressSummary(
  history: DailyMetric[],
  days: number,
  today: string,
) {
  const end = new Date(`${today}T00:00:00Z`),
    size = days === 7 ? 7 : 30;
  const snapshots = new Map(
    history
      .filter(
        (x) =>
          /^\d{4}-\d{2}-\d{2}$/.test(x.day) &&
          Number.isFinite(x.score) &&
          Number.isFinite(x.solved) &&
          x.score >= 0 &&
          x.solved >= 0,
      )
      .map((x) => [x.day, x]),
  );
  const points = Array.from({ length: size }, (_, i) => {
    const date = new Date(end);
    date.setUTCDate(date.getUTCDate() - size + 1 + i);
    const day = date.toISOString().slice(0, 10),
      value = snapshots.get(day);
    return { day, score: value?.score ?? null, solved: value?.solved ?? null };
  });
  const tracked = points.filter(
      (x): x is { day: string; score: number; solved: number } =>
        x.score !== null && x.solved !== null,
    ),
    first = tracked[0],
    last = tracked.at(-1);
  return {
    points,
    scoreGain: tracked.length > 1 ? last!.score - first.score : null,
    solvedGain: tracked.length > 1 ? last!.solved - first.solved : null,
    trackedDays: tracked.length,
  };
}
