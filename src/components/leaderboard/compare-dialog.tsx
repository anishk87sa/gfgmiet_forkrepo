"use client";
import { useEffect, useState } from "react";
import { Dialog } from "../dialog";
import type { PublicLeaderboardRow } from "@/lib/types";
export function CompareDialog({
  handles,
  open,
  onClose,
}: {
  handles: string[];
  open: boolean;
  onClose: () => void;
}) {
  const [items, setItems] = useState<PublicLeaderboardRow[]>([]),
    [message, setMessage] = useState(""),
    [pending, setPending] = useState(false),
    [refresh, setRefresh] = useState(0),
    key = handles.join(",");
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    let generation = 0;
    async function load() {
      const current = ++generation;
      const isCurrent = () =>
        !controller.signal.aborted && current === generation;
      setPending(true);
      setItems([]);
      setMessage("Checking current public visibility…");
      try {
        const r = await fetch(
          `/api/leaderboard/compare?handles=${encodeURIComponent(key)}`,
          { cache: "no-store", signal: controller.signal },
        );
        const data = await r.json();
        if (!r.ok) throw new Error(data.message);
        if (isCurrent()) {
          setItems(data.items);
          setMessage(
            data.message ||
              "Current public snapshots. Private history is never included.",
          );
        }
      } catch (e) {
        if (isCurrent())
          setMessage(
            e instanceof Error ? e.message : "Comparison unavailable. Retry.",
          );
      } finally {
        if (isCurrent()) setPending(false);
      }
    }
    void load();
    const visible = () => {
      if (document.visibilityState === "visible") void load();
    };
    document.addEventListener("visibilitychange", visible);
    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", visible);
    };
  }, [open, key, refresh]);
  return (
    <Dialog
      title="Compare public profiles"
      open={open}
      onClose={onClose}
      drawer
    >
      <p role="status" aria-live="polite">
        {message}
      </p>
      <div className="compare-grid">
        {items.map((r) => (
          <article className="compare-card" key={r.username}>
            <span className="eyebrow">@{r.username}</span>
            <h3>{r.display_name}</h3>
            <dl>
              <div>
                <dt>GFG coding score</dt>
                <dd>{r.score.toLocaleString("en-IN")}</dd>
              </div>
              <div>
                <dt>Problems solved</dt>
                <dd>{r.solved.toLocaleString("en-IN")}</dd>
              </div>
              <div>
                <dt>Score rank / solved rank</dt>
                <dd>
                  #{r.score_rank} / #{r.solved_rank}
                </dd>
              </div>
            </dl>
            <span className="badge neutral">
              {r.source === "verified_import" ? "Verified import" : "GFG sync"}
            </span>
            <p className="label-line">
              Snapshot{" "}
              {new Date(r.updated_at).toLocaleString("en-IN", {
                timeZone: "UTC",
              })}{" "}
              UTC
            </p>
            <a
              className="text-link"
              href={`https://www.geeksforgeeks.org/profile/${r.username}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit GFG profile ↗
            </a>
          </article>
        ))}
      </div>
      <button
        className="button secondary"
        disabled={pending}
        onClick={() => setRefresh((x) => x + 1)}
      >
        {pending ? "Checking…" : "Refresh comparison"}
      </button>
    </Dialog>
  );
}
