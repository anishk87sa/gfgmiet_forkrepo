"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Code2,
  Trophy,
  BookOpen,
  Settings2,
  ShieldCheck,
  Link2,
  ArrowRight,
  Compass,
  ExternalLink,
} from "lucide-react";
import type { WorkspaceData } from "@/lib/workspace-types";
import { WorkspaceShell } from "./shell";
import { ProgressChart } from "./progress-chart";
import { Difficulty } from "./difficulty";
import { Dialog } from "../dialog";
import { StatCard } from "../ui/stat-card";
import { ConnectionPanel, connectionLabel } from "./connection-panel";
import { SolvedProblems } from "./solved-problems";
import {OrganizerView} from "./organizer-view";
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
    router = useRouter();
  const { member, link, stats, history } = data,
    verified =
      link?.status === "approved" &&
      link.control_verified &&
      link.email_verified,
    rejected = link?.status === "rejected",
    profileUrl = preview ? "/preview/workspace?view=profile" : "/profile";
  const progress = data.learningSummary;
  const connectionUnavailable=!link&&data.dataError;
  if(member.is_admin)return <OrganizerView data={data} profile={profile} preview={preview}/>;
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
                : `Welcome back, ${member.display_name.split(" ")[0]}. Make room for your next breakthrough.`}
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
              {connectionLabel(link,connectionUnavailable)}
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
          <div className="workspace-notice warning" role="status">
            Some profile data is temporarily unavailable. Retry shortly to see
            your saved progress.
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
                  {connectionUnavailable ? "Connection unavailable" : verified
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
                {connectionUnavailable ? "Your saved connection could not be checked." : link
                  ? `@${link.username}`
                  : "Your GFG handle will appear here."}{" "}
                <span>·</span> Your email stays private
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
          <StatCard
            label="GFG CODING SCORE"
            value={stats?.score ?? null}
            note={
              stats?.source === "verified_import"
                ? "Organizer-verified profile import"
                : "Your saved GFG coding score"
            }
            icon={<Trophy size={16} />}
            status="is-highlight"
          />
          <StatCard
            label="PROBLEMS SOLVED"
            value={stats?.solved ?? null}
            note="Your all-time verified practice"
            icon={<Code2 size={16} />}
          />
          <StatCard
            label="CAMPUS RANK"
            value={
              data.myRank?.scoreRank ??
              (member.public_visible ? "Not shown" : "Private")
            }
            note={
              data.myRank
                ? "Ranked by GFG coding score"
                : member.public_visible ? "Open the board to check your saved rank." : "Public sharing is off. Your profile stays private."
            }
            icon={<Compass size={16} />}
          />
          <StatCard
            label="LEARNING PROGRESS"
            value={
              progress
                ? `${progress.completed}/${progress.total}`
                : "Not loaded"
            }
            note={progress?"Your self-reported roadmap checkpoints":"Reload to check your saved learning."}
            icon={<BookOpen size={16} />}
          />
        </div>
        <div className="workspace-analytics">
          <ProgressChart
            history={history}
            todayUtc={data.todayUtc}
            unavailable={data.historyError}
          />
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
              Take your momentum back to GFG. Keep your learning and progress
              close.
            </p>
            <a
              href="https://www.geeksforgeeks.org/explore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start practicing <ArrowUpRight size={19} />
            </a>
          </section>
          <ConnectionPanel
            data={data}
            profile={profile}
            preview={preview}
            onManage={() => setConnection(true)}
          />
          <section className="workspace-panel next-step-panel">
            <span className="micro-label">KEEP THE MOMENTUM</span>
            <h2>
              {progress?.nextTitle ||
                "Your saved learning is not loaded."}
            </h2>
            <Link href={progress?.nextHref || "/learning"}>
              <span>
                <BookOpen size={18} />
                {progress
                  ? "Continue learning"
                  : "Check saved learning"}
              </span>
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/learning">
              <span>
                <ShieldCheck size={18} />
                Your saved learning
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
            <small className="quiet-note">
              Learning checkpoints never change your GFG score.
            </small>
          </section>
        </div>
        <SolvedProblems data={data} profile={profile} preview={preview} />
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
            Use the GFG account made with your college email. Profile control
            and matching email are checked independently.
          </p>
          {connectionUnavailable ? <p role="status">Your GFG connection could not be checked. Its verification has not been reset. Retry from account settings.</p> : verified ? <div className="notice" role="status"><strong>Your GFG connection is verified.</strong><p>Profile control and matching email are complete. Your saved progress stays connected; you do not need to request another link.</p></div> : link ? <div className="notice" role="status"><strong>{rejected?"Your review was not approved.":"Your verification request is saved."}</strong><p>Check your account settings for its status. You do not need to reconnect your college Google account.</p></div> : [
            {
              title: "Verify your profile",
              text: "Request a link review. An organizer checks that this is your own GFG account.",
            },
            {
              title: "Bring your progress",
              text: "Submit a complete profile import for review, or refresh when automatic sync is configured.",
            },
            {
              title: "Keep going",
              text: "Saved snapshots build your chart. You choose whether your verified stats appear publicly.",
            },
          ].map((step, i) => (
            <div className="verification-step" key={step.title}>
              <span>0{i + 1}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
          <Link
            className="button"
            href={preview ? "/join" : "/settings#gfg-connection"}
          >
            {connectionUnavailable ? "Retry connection check" : link ? "Review account settings" : "Connect your GFG profile"}
            <ArrowRight size={17} />
          </Link>
          <small>
            Never share passwords, cookies or one-time codes. Your college email
            stays private.
          </small>
        </div>
      </Dialog>
    </WorkspaceShell>
  );
}
