"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Roadmap } from "@/lib/learning/types";
import { summarizeRoadmap } from "@/lib/learning/progress";
import { learningItems } from "@/content/learning";
import { useLearning } from "./provider";
export function RoadmapProgress({ roadmap }: { roadmap: Roadmap }) {
  const l = useLearning(),
    summary = summarizeRoadmap(roadmap, l.state.completedIds);
  return (
    <>
      {l.ready ? (
        <div className="roadmap-summary">
          <strong>
            {summary.completed} of {summary.total} milestones completed
          </strong>
          <span>{summary.percent}% · self-reported</span>
          <progress
            max={summary.total}
            value={summary.completed}
            aria-label="Roadmap completion"
          />
        </div>
      ) : (
        <div className="roadmap-summary">
          <strong>Saved progress not loaded</strong>
          <span>
            Your lessons remain available. No completion total is shown until
            your saved state is confirmed.
          </span>
        </div>
      )}
      <ol className="milestone-list">
        {roadmap.milestones.map((m, i) => (
          <li
            className={l.state.completedIds.includes(m.id) ? "completed" : ""}
            key={m.id}
            id={m.id}
          >
            <span className="milestone-number">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="milestone-content">
              <h2>{m.title}</h2>
              <p>{m.goal}</p>
              <ul>
                {m.checklist.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="milestone-links">
                {m.resourceIds.map((id) => {
                  const r = learningItems.find((x) => x.id === id)!;
                  return (
                    <a
                      className="text-link"
                      href={r.url}
                      key={id}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {r.title} <ArrowRight size={15} />
                    </a>
                  );
                })}
              </div>
            </div>
            <label className="milestone-check">
              <input
                type="checkbox"
                checked={l.state.completedIds.includes(m.id)}
                disabled={!l.ready || l.pending}
                onChange={(e) =>
                  void l.change("progress", m.id, e.target.checked)
                }
              />
              <span className="sr-only">Complete {m.title}</span>
              <span aria-hidden="true">Done</span>
            </label>
          </li>
        ))}
      </ol>
      <p className="quiet-note">
        These checkmarks track your own learning. They do not change your GFG
        coding score or campus rank.{" "}
        <Link href="/leaderboard">Explore the leaderboard</Link>
      </p>
    </>
  );
}
