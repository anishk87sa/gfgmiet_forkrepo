import { serverClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { milestoneIds, resourceIds } from "./validation";
import type { LearningState } from "./types";
export async function getLearningState(
  memberId: string,
): Promise<LearningState> {
  const client = await serverClient();
  if (!client) throw new Error("Learning service is unavailable.");
  const [progress, bookmarks] = await Promise.all([
    client
      .from("learning_progress")
      .select("milestone_id")
      .eq("member_id", memberId)
      .limit(128),
    client
      .from("member_bookmarks")
      .select("resource_id")
      .eq("member_id", memberId)
      .limit(100),
  ]);
  if (progress.error || bookmarks.error)
    throw new Error(
      "Learning service is unavailable. Your saved state is retained.",
    );
  return {
    completedIds: (progress.data || [])
      .map((x) => x.milestone_id)
      .filter((x) => milestoneIds.has(x)),
    bookmarkIds: (bookmarks.data || [])
      .map((x) => x.resource_id)
      .filter((x) => resourceIds.has(x)),
  };
}
async function mutate(
  name: string,
  args: Record<string, unknown>,
  memberId: string,
) {
  const { error } = await adminClient().rpc(name, args);
  if (error)
    throw new Error(
      "Could not save your learning. Check membership and retry.",
    );
  return getLearningState(memberId);
}
export function saveLearningProgress(
  memberId: string,
  id: string,
  completed: boolean,
) {
  return mutate(
    "set_learning_progress",
    { p_member: memberId, p_milestone: id, p_completed: completed },
    memberId,
  );
}
export function saveLearningBookmark(
  memberId: string,
  id: string,
  saved: boolean,
) {
  return mutate(
    "set_learning_bookmark",
    { p_member: memberId, p_resource: id, p_saved: saved },
    memberId,
  );
}
export function importLearningState(memberId: string, state: LearningState) {
  return mutate(
    "import_learning_state",
    {
      p_member: memberId,
      p_completed: state.completedIds,
      p_bookmarks: state.bookmarkIds,
    },
    memberId,
  );
}
