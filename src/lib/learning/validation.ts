import { learningItems } from "@/content/learning";
import { roadmaps } from "@/content/roadmaps";
import type { LearningState } from "./types";
export const milestoneIds = new Set(
  roadmaps.flatMap((r) => r.milestones.map((m) => m.id)),
);
export const resourceIds = new Set(learningItems.map((r) => r.id));
export function validateLearningImport(
  input: Record<string, unknown>,
): LearningState {
  if (
    Object.keys(input).some(
      (k) => !["completedIds", "bookmarkIds"].includes(k),
    ) ||
    !Array.isArray(input.completedIds) ||
    !Array.isArray(input.bookmarkIds) ||
    input.completedIds.length > 128 ||
    input.bookmarkIds.length > 100
  )
    throw new Error(
      "Use a bounded learning import with completedIds and bookmarkIds.",
    );
  if (
    input.completedIds.some(
      (x) => typeof x !== "string" || !milestoneIds.has(x),
    ) ||
    input.bookmarkIds.some((x) => typeof x !== "string" || !resourceIds.has(x))
  )
    throw new Error(
      "The learning import contains unknown or retired items. Refresh the catalog and retry.",
    );
  return {
    completedIds: [...new Set(input.completedIds)] as string[],
    bookmarkIds: [...new Set(input.bookmarkIds)] as string[],
  };
}
