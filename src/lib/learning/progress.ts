import type { Roadmap } from "./types";
export function summarizeRoadmap(
  roadmap: Roadmap,
  completedIds: readonly string[],
) {
  const completedSet = new Set(completedIds),
    completed = roadmap.milestones.filter((m) => completedSet.has(m.id)).length,
    total = roadmap.milestones.length;
  return {
    completed,
    total,
    percent: total ? Math.round((completed / total) * 100) : 0,
    nextMilestoneId:
      roadmap.milestones.find((m) => !completedSet.has(m.id))?.id || null,
  };
}
