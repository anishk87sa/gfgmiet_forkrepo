import type { Member } from "./types";
import type { DailyMetric } from "./progress";
export type WorkspaceData = {
  member: Member;
  link: {
    username: string;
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
