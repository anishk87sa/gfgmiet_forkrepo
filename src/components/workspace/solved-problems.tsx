"use client";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Code2,
  CheckCircle2,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import type { WorkspaceData } from "@/lib/workspace-types";
export function SolvedProblems({
  data,
  profile = false,
  preview = false,
}: {
  data: WorkspaceData;
  profile?: boolean;
  preview?: boolean;
}) {
  const problemsPath = preview
      ? "/preview/workspace"
      : profile
        ? "/profile"
        : "/dashboard",
    pageUrl = (offset: number) =>
      `${problemsPath}?${new URLSearchParams({ ...(preview && profile ? { view: "profile" } : {}), offset: String(offset), q: data.query })}`;
  return (
    <section className="workspace-panel problems-panel">
      <div className="panel-heading">
        <div>
          <span className="micro-label">THE WORK YOU’VE PUT IN</span>
          <h2>Solved problems</h2>
        </div>
        <form className="workspace-search" action={problemsPath}>
          {preview && profile && (
            <input type="hidden" name="view" value="profile" />
          )}
          <Search size={16} />
          <label className="sr-only" htmlFor="problem-search">
            Search solved problems
          </label>
          <input
            id="problem-search"
            name="q"
            placeholder="Search your problems"
            defaultValue={data.query}
            maxLength={100}
          />
          <button type="submit" aria-label="Search solved problems">
            <ArrowRight size={15} />
          </button>
        </form>
      </div>
      {data.problemsError ? (
        <div className="workspace-empty">
          <p>We couldn’t load this list. Your saved progress is safe.</p>
        </div>
      ) : data.problems.length ? (
        <>
          <div className="workspace-table">
            <table>
              <caption className="sr-only">Your solved GFG problems</caption>
              <thead>
                <tr>
                  <th>PROBLEM</th>
                  <th>DIFFICULTY</th>
                  <th>STATUS</th>
                  <th>
                    <span className="sr-only">Open problem</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.problems.map((p) => (
                  <tr key={p.slug}>
                    <td>
                      <a
                        href={`https://www.geeksforgeeks.org/problems/${p.slug}/1`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {p.title}
                      </a>
                    </td>
                    <td>
                      <span
                        className={`difficulty-tag ${p.difficulty.toLowerCase()}`}
                      >
                        {p.difficulty}
                      </span>
                    </td>
                    <td>
                      <span className="solved-tag">
                        <CheckCircle2 size={13} /> Solved
                      </span>
                    </td>
                    <td>
                      <a
                        href={`https://www.geeksforgeeks.org/problems/${p.slug}/1`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${p.title} on GFG`}
                      >
                        <ArrowUpRight size={17} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="workspace-pagination">
            <span>
              Showing {data.offset + 1}–{data.offset + data.problems.length}
              {preview ? " · sample problems" : ""}
            </span>
            <div>
              {data.offset > 0 && (
                <Link href={pageUrl(Math.max(0, data.offset - 50))}>
                  Previous
                </Link>
              )}
              {data.problems.length === 50 && (
                <Link href={pageUrl(data.offset + 50)}>
                  Next 50 <ChevronRight size={14} />
                </Link>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="workspace-empty">
          <Code2 size={26} />
          <h3>
            {data.query
              ? "No matching problems."
              : "Your next solved problem belongs here."}
          </h3>
          <p>
            {data.query
              ? "Try another search."
              : "Connect and sync your verified GFG account to bring your practice into focus."}
          </p>
          <a
            className="text-link"
            href="https://www.geeksforgeeks.org/explore"
            target="_blank"
            rel="noopener noreferrer"
          >
            Find your next challenge <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </section>
  );
}
