"use client";
import { useSyncExternalStore } from "react";
import { Bookmark as Icon } from "lucide-react";
function subscribe(listener: () => void) {
  window.addEventListener("bookmarks", listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener("bookmarks", listener);
    window.removeEventListener("storage", listener);
  };
}
export function Bookmark({ slug }: { slug: string }) {
  const saved = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(`gfgmiet:${slug}`) === "1";
      } catch {
        return false;
      }
    },
    () => false,
  );
  return (
    <button
      className={`bookmark icon-button ${saved ? "saved" : ""}`}
      aria-label={`${saved ? "Remove" : "Save"} resource bookmark`}
      aria-pressed={saved}
      onClick={() => {
        try {
          localStorage.setItem(`gfgmiet:${slug}`, saved ? "0" : "1");
          window.dispatchEvent(new Event("bookmarks"));
        } catch {
          /* Local bookmarks are optional when browser storage is unavailable. */
        }
      }}
    >
      <Icon size={17} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
