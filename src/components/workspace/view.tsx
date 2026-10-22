"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Trophy,
  CalendarDays,
  ShieldCheck,
  RefreshCw,
  Link2,
  Search,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  BookOpen,
  Settings2,
} from "lucide-react";
import type { WorkspaceData } from "@/lib/workspace-types";
import { progressSummary } from "@/lib/progress";
import { WorkspaceShell } from "./shell";
import { ProgressChart } from "./progress-chart";
import { Difficulty } from "./difficulty";
import { Dialog } from "../dialog";
export function WorkspaceView({
  data,
  profile = false,
  preview = false,
}: {
  data: WorkspaceData;
  profile?: boolean;
  preview?: boolean;
}) {
  const [connection, setConnection] = useState(false),
    router = useRouter(),
    reduced = useReducedMotion();
  const { member, link, stats, history } = data,
    verified =
      link?.status === "approved" &&
      link.control_verified &&
      link.email_verified,
    summary = progressSummary(
      history,
      30,
      new Date().toISOString().slice(0, 10),
    ),
    rejected = link?.status === "rejected",
    connectionLabel = verified
      ? "GFG connected"
      : rejected
        ? "GFG review not approved"
        : link
          ? "GFG review pending"
          : "Connect GFG",
    profileUrl = preview ? "/preview/workspace?view=profile" : "/profile",
    problemsPath = preview
      ? "/preview/workspace"
      : profile
        ? "/profile"
        : "/dashboard",
    pageUrl = (offset: number) =>
      `${problemsPath}?${new URLSearchParams({ ...(preview && profile ? { view: "profile" } : {}), offset: String(offset), q: data.query })}`;
  const cards = [
    {
      label: "PROBLEMS SOLVED",
      value: stats?.solved,
      icon: Code2,
      caption: "Your all-time GFG practice",
      gain: summary.solvedGain,
    },
    {
      label: "CODING SCORE",
      value: stats?.score,
      icon: Trophy,
      caption: "Fetched from your GFG account",
      gain: summary.scoreGain,
    },
    {
      label: "TRACKED DAYS",
      value: history.length || null,
      icon: CalendarDays,
      caption: "Saved daily snapshots",
      gain: null,
    },
    {
      label: "GFG CONNECTION",
      value: null,
      icon: ShieldCheck,
      caption: verified
        ? "Profile and matching email verified"
        : link
          ? rejected
            ? "Request a new organizer review"
            : "Organizer review pending"
          : "Link your account to begin",
      text: verified
        ? "Verified"
        : rejected
          ? "Not approved"
          : link
            ? "In review"
            : "Not linked",
      gain: null,
    },
  ];
  return (
    <WorkspaceShell
      member={member}
      active={profile ? "profile" : "dashboard"}
      preview={preview}
    >
      <main id="main" className="workspace-main">
        <div className="workspace-title">
          <div>
            <span className="micro-label">
              {profile
                ? "YOUR CAMPUS CODING IDENTITY"
                : "YOUR PERSONAL PRACTICE SPACE"}
            </span>
            <h1>
              {profile ? member.display_name : "Your progress, in focus."}
            </h1>
            <p>
              {profile
                ? "A profile built around the work you put in."
                : `Welcome back, ${member.display_name.split(" ")[0]}. Small steps. Stronger foundations.`}
            </p>
          </div>
          <div className="workspace-title-actions">
            {!profile && (
              <button
                className="button secondary small"
                onClick={() => router.push(profileUrl)}
              >
                View profile <ArrowUpRight size={16} />
              </button>
            )}
            <button
              className="button small"
              onClick={() => setConnection(true)}
            >
              <Link2 size={16} />
              {connectionLabel}
            </button>
          </div>
        </div>
        {(data.error || data.message) && (
          <div
            className={`workspace-notice ${data.error ? "warning" : ""}`}
            role={data.error ? "alert" : "status"}
          >
            {data.error || data.message}
          </div>
        )}
        {data.dataError && (
          <div className="workspace-notice warning">
            Some profile data is temporarily unavailable. We haven&apos;t
            replaced it with sample numbers.
          </div>
        )}
        {profile && (
          <section className="profile-identity workspace-panel">
            <div className="profile-avatar">
              {member.display_name
                .split(" ")
                .map((x) => x[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div className="profile-identity-copy">
              <div className="profile-labels">
                <span className="pill">
                  {member.is_admin ? "Private account" : "MIET member"}
                </span>
                <span className="pill neutral">
                  {verified
                    ? "GFG verified"
                    : link
                      ? rejected
                        ? "GFG review not approved"
                        : "GFG review pending"
                      : "GFG not linked"}
                </span>
              </div>
              <strong>{member.display_name}</strong>
              <p>
                {link
                  ? `@${link.username}`
                  : "Your GFG handle will appear here."}{" "}
                <span>·</span> Your college email is private
              </p>
            </div>
            <div className="profile-identity-actions">
              <Link href="/settings" className="button secondary small">
                <Settings2 size={15} />
                Edit profile
              </Link>
              {link && (
                <a
                  className="text-link"
                  href={`https://www.geeksforgeeks.org/profile/${link.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GFG profile <ExternalLink size={14} />
                </a>
              )}
            </div>
          </section>
        )}
        <div className="workspace-stat-grid">
          {cards.map((c, i) => (
            <motion.section
              className="workspace-stat"
              key={c.label}
              initial={false}
              whileHover={reduced ? {} : { y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="stat-top">
                <span>
                  <c.icon size={15} />
                  {c.label}
                </span>
                <span className={`stat-arrow ${i === 0 ? "accent" : ""}`}>
                  <ArrowUpRight size={15} />
                </span>
              </div>
              <div className="stat-number">
                {c.text ??
                  (c.value === null || c.value === undefined
                    ? "—"
                    : c.value.toLocaleString("en-IN"))}
                {c.gain !== null && c.gain !== 0 && (
                  <span className="gain">
                    {c.gain > 0 ? "+" : ""}
                    {c.gain}
                  </span>
                )}
              </div>
              <p>{c.caption}</p>
            </motion.section>
          ))}
        </div>
        <div className="workspace-analytics">
          <ProgressChart history={history} unavailable={data.historyError} />
          <Difficulty
            values={stats?.difficulty || {}}
            total={stats?.solved ?? null}
          />
        </div>
        <div className="workspace-lower">
          <section className="practice-spotlight">
            <span className="spotlight-label">
              <Code2 size={14} />
              MAKE THE NEXT ONE COUNT
            </span>
            <h2>
              Your next
              <br />
              breakthrough starts
              <br />
              with one problem.
            </h2>
            <p>
              Take your momentum back to GFG. We&apos;ll keep your progress in
              one place.
            </p>
            <a
              href="https://www.geeksforgeeks.org/explore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start practicing <ArrowUpRight size={19} />
            </a>
          </section>
          <section className="workspace-panel connection-panel">
            <div className="panel-heading">
              <div>
                <span className="micro-label">CONNECTED, NOT COMPLICATED</span>
                <h2>Your GFG account</h2>
              </div>
              <span
                className={`connection-dot ${verified ? "verified" : ""}`}
              />
            </div>
            <div className="connection-handle">
              <span className="connection-mark">
                <Code2 size={25} />
              </span>
              <div>
                <strong>{link ? `@${link.username}` : "Make it yours."}</strong>
                <span>
                  {verified
                    ? "Verified profile connection"
                    : link
                      ? rejected
                        ? "Review not approved"
                        : "Verification in progress"
                      : "No GFG profile linked yet"}
                </span>
              </div>
            </div>
            <div className="connection-checks">
              <span>
                <ShieldCheck size={14} />
                {verified ? "Ownership verified" : "Ownership check pending"}
              </span>
              <span>
                <CheckCircle2 size={14} />
                {link?.email_verified
                  ? "Matching email verified"
                  : "Matching email check pending"}
              </span>
            </div>
            <div className="sync-line">
              <span>
                {stats
                  ? `Last sync: ${new Date(stats.fetched_at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" })} IST`
                  : "Your first sync starts after verification."}
              </span>
              {verified && !preview && (
                <form action="/api/gfg/refresh" method="post">
                  <button className="icon-button" aria-label="Sync GFG now">
                    <RefreshCw size={16} />
                  </button>
                </form>
              )}
            </div>
            {stats?.status === "stale" && (
              <p className="sync-warning">
                {stats.last_error ||
                  "GFG sync is unavailable. Your saved statistics are shown."}
              </p>
            )}
            <button
              className="panel-action"
              aria-label="Manage GFG connection"
              onClick={() => setConnection(true)}
            >
              Manage GFG connection <ArrowRight size={15} />
            </button>
          </section>
          <section className="workspace-panel next-step-panel">
            <span className="micro-label">KEEP THE MOMENTUM</span>
            <h2>
              A little direction.
              <br />A lot of possibility.
            </h2>
            <Link href="/resources?track=dsa">
              <span>
                <Code2 size={18} />
                DSA essentials
              </span>
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/resources?track=development">
              <span>
                <BookOpen size={18} />
                Build something new
              </span>
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/leaderboard">
              <span>
                <Trophy size={18} />
                Campus leaderboard
              </span>
              <ArrowUpRight size={16} />
            </Link>
          </section>
        </div>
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
                  <caption className="sr-only">
                    Your solved GFG problems
                  </caption>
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
      </main>
      <Dialog
        title="Your GFG connection"
        open={connection}
        onClose={() => setConnection(false)}
        drawer
      >
        <div className="connection-drawer-content">
          <span className="drawer-symbol">
            <Link2 size={28} />
          </span>
          <h3>
            Your practice.
            <br />
            One connected home.
          </h3>
          <p>
            Use the GFG profile you made with your college email. We fetch your
            available public coding score and solved-problem list.
          </p>
          <div className="verification-step">
            <span>01</span>
            <div>
              <strong>College membership</strong>
              <p>Your verified account is the starting point.</p>
            </div>
          </div>
          <div className="verification-step">
            <span>02</span>
            <div>
              <strong>Link your GFG handle</strong>
              <p>Request profile control and matching-email verification.</p>
            </div>
          </div>
          <div className="verification-step">
            <span>03</span>
            <div>
              <strong>Sync and see your progress</strong>
              <p>
                Daily snapshots build your progress chart. Refreshes are limited
                to once every 30 minutes.
              </p>
            </div>
          </div>
          <Link className="button" href={preview ? "/join" : "/settings"}>
            {link ? "Review account settings" : "Connect your GFG profile"}
            <ArrowUpRight size={16} />
          </Link>
          <small>
            Never share GFG passwords, cookies or one-time codes. Public
            leaderboard visibility stays your choice.
          </small>
        </div>
      </Dialog>
    </WorkspaceShell>
  );
}
