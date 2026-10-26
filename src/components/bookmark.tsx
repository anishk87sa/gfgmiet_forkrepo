"use client";
import { Bookmark as Icon } from "lucide-react";
import { useLearning } from "./learning/provider";
export function Bookmark({
  slug,
  title = "resource bookmark",
}: {
  slug: string;
  title?: string;
}) {
  const l = useLearning(),
    saved = l.state.bookmarkIds.includes(slug);
  return (
    <button
      className={`bookmark icon-button ${saved ? "saved" : ""}`}
      aria-label={`${saved ? "Unsave" : "Save"} ${title}`}
      aria-pressed={saved}
      disabled={!l.ready || l.pending}
      onClick={() => void l.change("bookmarks", slug, !saved)}
    >
      <Icon size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
