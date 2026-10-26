import { milestoneIds, resourceIds } from "./validation";
import type { LearningState } from "./types";
export const learningKey = "gfgmiet:learning:v1";
export const emptyLearning = (): LearningState => ({
  completedIds: [],
  bookmarkIds: [],
});
export function readLocalLearning(storage: Storage): LearningState {
  const raw = storage.getItem(learningKey);
  let data: Partial<LearningState> = {};
  try {
    if (raw && raw.length <= 16384) data = JSON.parse(raw);
  } catch {
    /* Ignore malformed visitor data. */
  }
  const completedIds = Array.isArray(data?.completedIds)
    ? data.completedIds.filter((x) => milestoneIds.has(x)).slice(0, 128)
    : [];
  const bookmarkIds = Array.isArray(data?.bookmarkIds)
    ? data.bookmarkIds.filter((x) => resourceIds.has(x)).slice(0, 100)
    : [];
  for (const id of resourceIds)
    if (storage.getItem(`gfgmiet:${id}`) === "1") bookmarkIds.push(id);
  return {
    completedIds: [...new Set(completedIds)],
    bookmarkIds: [...new Set(bookmarkIds)],
  };
}
export function writeLocalLearning(storage: Storage, state: LearningState) {
  storage.setItem(learningKey, JSON.stringify(state));
  for (const id of resourceIds) storage.removeItem(`gfgmiet:${id}`);
}
