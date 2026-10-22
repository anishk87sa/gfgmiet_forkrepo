import Link from "next/link";
import { ArrowUpRight, Search, Code2, BookOpen } from "lucide-react";
import { SectionTitle } from "@/components/section-title";
import { Bookmark } from "@/components/bookmark";
import { resources } from "@/content/resources";
export const metadata = { title: "Free resources" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ track?: string; q?: string }>;
}) {
  const { track, q = "" } = await searchParams;
  const items = resources.filter(
    (r) =>
      (!track || r.track === track) &&
      `${r.title} ${r.description} ${r.tag}`
        .toLowerCase()
        .includes(q.toLowerCase().slice(0, 100)),
  );
  return (
    <main id="main" className="container page-main">
      <SectionTitle
        label="A HEAD START, ON US"
        title="Stay curious. Keep learning."
        description="A small, considered collection of free resources. Less searching, more getting started."
      />
      <div className="resource-toolbar">
        <nav className="filter-tabs" aria-label="Resource tracks">
          {[
            ["", "Everything"],
            ["dsa", "DSA"],
            ["development", "Development"],
          ].map(([v, l]) => (
            <Link
              key={v}
              className={(!track && v === "") || track === v ? "active" : ""}
              href={`/resources${v ? `?track=${v}` : ""}`}
            >
              {l}
            </Link>
          ))}
        </nav>
        <form className="search-field">
          <Search size={17} />
          <label className="sr-only" htmlFor="q">
            Search resources
          </label>
          <input
            id="q"
            name="q"
            placeholder="Find something to learn…"
            defaultValue={q}
            maxLength={100}
          />
          {track && <input type="hidden" name="track" value={track} />}
          <button type="submit" aria-label="Search resources">
            <ArrowUpRight size={17} />
          </button>
        </form>
      </div>
      <div className="resource-grid">
        {items.map((r) => (
          <article className="resource-card" key={r.slug}>
            <div className="resource-card-top">
              <span className="resource-icon">
                {r.track === "dsa" ? (
                  <Code2 size={24} />
                ) : (
                  <BookOpen size={24} />
                )}
              </span>
              <Bookmark slug={r.slug} />
            </div>
            <span className="eyebrow">{r.tag}</span>
            <h2>{r.title}</h2>
            <p>{r.description}</p>
            <div className="resource-card-bottom">
              <span className="badge neutral">{r.level}</span>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${r.title}`}
              >
                <ArrowUpRight size={22} />
              </a>
            </div>
            <small>{r.note}</small>
          </article>
        ))}
      </div>
      {!items.length && (
        <div className="empty-state">
          <Search size={32} />
          <h2>No matches this time.</h2>
          <p>Try another topic or explore all the resources.</p>
          <Link className="button secondary" href="/resources">
            Clear filters
          </Link>
        </div>
      )}
      <div className="quiet-note">
        Bookmarks stay in this browser. No account needed.
      </div>
    </main>
  );
}
