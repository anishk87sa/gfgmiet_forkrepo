import Link from "next/link";
import { ArrowUpRight, BookOpen, Code2 } from "lucide-react";
import { learningItems } from "@/content/learning";
import { Bookmark } from "../bookmark";
import { SectionTitle } from "../section-title";
import { LearningProvider, LearningStatus } from "./provider";
export type CatalogFilters = {
  track?: string;
  kind?: string;
  level?: string;
  q?: string;
};
export function Catalog({
  filters = {},
  base = "/courses",
}: {
  filters?: CatalogFilters;
  base?: string;
}) {
  const q = (typeof filters.q === "string" ? filters.q : "").slice(0, 100),
    items = learningItems.filter(
      (r) =>
        (!filters.track || r.track === filters.track) &&
        (!filters.kind || r.kind === filters.kind) &&
        (!filters.level || r.level === filters.level) &&
        `${r.title} ${r.summary} ${r.provider}`
          .toLowerCase()
          .includes(q.toLowerCase()),
    );
  return (
    <main id="main" className="container page-main">
      <SectionTitle as="h1"
        label="LEARN SOMETHING. BUILD SOMETHING."
        title="A little direction. A lot of possibility."
        description="Free learning, chosen with a purpose. Find your next lesson and turn it into something you can show."
      />
      <form className="learning-filters" action={base}>
        <label>
          Track
          <select name="track" defaultValue={filters.track || ""}>
            <option value="">All tracks</option>
            <option value="dsa">DSA</option>
            <option value="development">Development</option>
          </select>
        </label>
        <label>
          Format
          <select name="kind" defaultValue={filters.kind || ""}>
            <option value="">All formats</option>
            <option value="course">Courses</option>
            <option value="tutorial">Tutorials</option>
            <option value="practice">Practice</option>
          </select>
        </label>
        <label>
          Level
          <select name="level" defaultValue={filters.level || ""}>
            <option value="">All levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
          </select>
        </label>
        <label>
          Search
          <input
            name="q"
            maxLength={100}
            defaultValue={q}
            placeholder="Find your next topic"
          />
        </label>
        <button className="button primary">Apply filters</button>
        <Link href={base} className="text-link">
          Clear filters
        </Link>
      </form>
      <LearningProvider browserOnly>
        <LearningStatus />
        <div className="resource-grid">
          {items.map((r) => (
            <article className="resource-card" key={r.id}>
              <div className="resource-card-top">
                <span className="resource-icon">
                  {r.track === "dsa" ? <Code2 /> : <BookOpen />}
                </span>
                <Bookmark slug={r.id} title={r.title} />
              </div>
              <span className="eyebrow">
                {r.provider} · {r.kind}
              </span>
              <h2>{r.title}</h2>
              <p>{r.summary}</p>
              <p className="label-line">
                Prerequisites:{" "}
                {r.prerequisites.join(", ") ||
                  "Start here — no prior experience needed"}
              </p>
              <div className="resource-card-bottom">
                <span className="badge neutral">{r.level}</span>
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  Start learning <ArrowUpRight size={18} />
                </a>
              </div>
              <small>{r.accessNote}</small>
              <small>Reviewed {r.reviewedAt}</small>
            </article>
          ))}
        </div>
      </LearningProvider>
      {!items.length && (
        <div className="empty-state">
          <h2>No matching lessons yet.</h2>
          <p>Try a broader search or another format.</p>
          <Link href={base} className="button secondary">
            Explore all learning
          </Link>
        </div>
      )}
      <div className="quiet-note">
        External learning opens on the provider’s site. Certificates and paid
        upgrades are separate.
      </div>
    </main>
  );
}
