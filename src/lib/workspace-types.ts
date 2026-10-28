import type { Member } from "./types";
import type { SyncResult } from "./gfg/contracts";
import type { DailyMetric } from "./progress";
export type WorkspaceData = {
  member: Member;
  todayUtc: string;
  myRank: { scoreRank: number; solvedRank: number } | null;
  sync: SyncResult;
  learningSummary?: {
    completed: number;
    total: number;
    nextTitle: string;
    nextHref: string;
  } | null;
  link: {
    username: string;
    requested_at?: string;
    status: string;
    control_verified: boolean;
    email_verified: boolean;
  } | null;
  stats: {
    score: number;
    solved: number;
    difficulty: Record<string, number>;
    fetched_at: string;
    status: string;
    last_error: string | null;
    source?: "gfg_sync" | "verified_import";
  } | null;
  history: DailyMetric[];
  problems: { title: string; slug: string; difficulty: string }[];
  offset: number;
  query: string;
  dataError: boolean;
  historyError: boolean;
  problemsError: boolean;
  message?: string;
  error?: string;
};
