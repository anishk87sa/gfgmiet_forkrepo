export type LearningTrack = "dsa" | "development";
export type LearningLevel = "beginner" | "intermediate";
export type LearningItem = {
  id: string;
  title: string;
  provider: string;
  kind: "course" | "tutorial" | "practice";
  track: LearningTrack;
  level: LearningLevel;
  prerequisites: string[];
  summary: string;
  url: string;
  accessNote: string;
  reviewedAt: string;
  durationLabel?: string;
};
export type Milestone = {
  id: string;
  title: string;
  goal: string;
  resourceIds: string[];
  checklist: string[];
};
export type Roadmap = {
  slug: string;
  title: string;
  summary: string;
  track: LearningTrack;
  level: LearningLevel;
  prerequisites: string[];
  milestones: Milestone[];
};
export type LearningState = { completedIds: string[]; bookmarkIds: string[] };
