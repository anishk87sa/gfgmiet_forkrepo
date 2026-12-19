"use client";
import Link from "next/link";
import { roadmaps } from "@/content/roadmaps";
import { learningItems } from "@/content/learning";
import { summarizeRoadmap } from "@/lib/learning/progress";
import { useLearning } from "./provider";
import { Bookmark } from "../bookmark";
export function ContinueLearning() {
  const l = useLearning();
  return (
    <>
      <div className="roadmap-grid">
        {roadmaps.map((r) => {
          const p = summarizeRoadmap(r, l.state.completedIds),
            next = r.milestones.find((m) => m.id === p.nextMilestoneId);
          return (
            <article className="roadmap-card" key={r.slug}>
              <span className="eyebrow">{r.track}</span>
              <h2>{r.title}</h2>
              {l.ready ? (
                <>
                  <progress
                    max={p.total}
                    value={p.completed}
                    aria-label={`${r.title} completion`}
                  />
                  <span>
                    {p.completed}/{p.total} milestones · {p.percent}%
                  </span>
                  <p>
                    {next
                      ? `Next: ${next.title}`
                      : "All current milestones complete. Time to put them to work."}
                  </p>
                </>
              ) : (
                <p>
                  Saved progress not loaded. You can still explore every lesson.
                </p>
              )}
              <Link
                className="button secondary"
                href={`/roadmaps/${r.slug}${l.ready && next ? "#" + next.id : ""}`}
              >
                {!l.ready
                  ? "Explore the roadmap"
                  : p.completed
                    ? "Continue learning"
                    : "Start the roadmap"}
              </Link>
            </article>
          );
        })}
      </div>
      <div className="section-heading">
        <h2>Your saved learning</h2>
        <Link className="text-link" href="/courses">
          Explore the catalog ↗
        </Link>
      </div>
      <div className="resource-grid">
        {learningItems
          .filter((r) => l.state.bookmarkIds.includes(r.id))
          .map((r) => (
            <article key={r.id} className="resource-card">
              <div className="resource-card-top">
                <span className="eyebrow">{r.provider}</span>
                <Bookmark slug={r.id} title={r.title} />
              </div>
              <h3>{r.title}</h3>
              <p>{r.summary}</p>
              <a
                className="text-link"
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open learning ↗
              </a>
            </article>
          ))}
      </div>
      {l.ready && !l.state.bookmarkIds.length && (
        <div className="empty-state">
          <h3>Leave something for your future self.</h3>
          <p>
            {l.authenticated
              ? "Import browser saves to see them in your account."
              : "Save a course or resource and find it here when you’re ready."}
          </p>
        </div>
      )}
    </>
  );
}
