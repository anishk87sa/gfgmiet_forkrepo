export type Member = {
  id: string;
  display_name: string;
  is_admin: boolean;
  public_visible: boolean;
  active: boolean;
};
export type Problem = {
  slug: string;
  title: string;
  difficulty: "School" | "Basic" | "Easy" | "Medium" | "Hard";
};
export type GfgSnapshot = {
  username: string;
  score: number;
  solved: number;
  difficulty: Record<string, number>;
  fetchedAt: string;
  problems: Problem[];
  complete: boolean;
};
export type PublicLeaderboardRow = {
  display_name: string;
  username: string;
  score: number;
  solved: number;
  score_rank: number;
  solved_rank: number;
  updated_at: string;
  source?: "gfg_sync" | "verified_import";
};
export type Page<T> = {
  items: T[];
  nextCursor: string | null;
  oldestUpdatedAt: string | null;
  latestUpdatedAt: string | null;
};
export type LeaderboardAccount =
  | {kind:"guest"}
  | {kind:"organizer"}
  | {kind:"unavailable"}
  | {kind:"member";connection:"unlinked"|"pending"|"rejected"|"verified";publicVisible:boolean;hasSnapshot:boolean;rank:number|null};
