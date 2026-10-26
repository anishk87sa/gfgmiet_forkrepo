import { learningItems } from "./learning";
// Existing resource URLs and browser bookmark IDs remain stable.
export const resources = learningItems.map((x) => ({
  slug: x.id,
  title: x.title,
  track: x.track,
  level: x.level === "beginner" ? "Beginner" : "Intermediate",
  description: x.summary,
  url: x.url,
  tag:
    x.kind === "course"
      ? "FREE COURSE"
      : x.kind === "practice"
        ? "PRACTICE"
        : "LEARNING GUIDE",
  note: x.accessNote,
}));
