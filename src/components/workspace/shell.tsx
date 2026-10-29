"use client";
import Link from "next/link";
import { useState } from "react";
import {
  LayoutDashboard,
  UserRound,
  Trophy,
  BookOpen,
  Settings2,
  LogOut,
  ArrowUpRight,
  HelpCircle,
  Code2,
  ListChecks,
  MoreHorizontal,
} from "lucide-react";
import { Brand } from "../brand";
import { Dialog } from "../dialog";
import type { Member } from "@/lib/types";
export function WorkspaceShell({
  member,
  active = "dashboard",
  preview = false,
  children,
}: {
  member: Member;
  active?: "dashboard" | "profile" | "settings" | "admin" | "learning" | "leaderboard";
  preview?: boolean;
  children: React.ReactNode;
}) {
  const [panel, setPanel] = useState<"help" | "updates" | "more" | null>(null);
  const route = (name: string) =>
    preview && name === "leaderboard"
      ? "/preview/workspace?view=leaderboard"
      : preview && (name === "dashboard" || name === "profile")
        ? `/preview/workspace${name === "profile" ? "?view=profile" : ""}`
        : `/${name}`;
  const initials = member.display_name
    .split(" ")
    .filter(Boolean)
    .map((x) => x[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const links = [
    {
      name: "Overview",
      path: route("dashboard"),
      icon: LayoutDashboard,
      key: "dashboard",
    },
    { name: "Learn", path: "/learning", icon: BookOpen, key: "learning" },
    {
      name: "Leaderboard",
      path: route("leaderboard"),
      icon: Trophy,
      key: "leaderboard",
    },
    {
      name: "Your profile",
      path: route("profile"),
      icon: UserRound,
      key: "profile",
    },
    ...(member.is_admin
      ? [
          {
            name: "Organizer queue",
            path: "/admin",
            icon: ListChecks,
            key: "admin",
          },
        ]
      : []),
  ];
  return (
    <div className="workspace-root">
      <aside className="workspace-sidebar">
        <div className="workspace-brand">
          <Brand />
        </div>
        <nav aria-label="Workspace navigation">
          {links.map((l) => (
            <Link
              href={l.path}
              key={l.key}
              aria-label={l.name}
              aria-current={active === l.key ? "page" : undefined}
              className={active === l.key ? "is-active" : ""}
            >
              <l.icon size={21} />
              <span>{l.name}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <Link
            href="/settings"
            aria-label="Settings"
            className={active === "settings" ? "is-active" : ""}
          >
            <Settings2 size={21} />
            <span>Settings</span>
          </Link>
          <button aria-label="Workspace help" onClick={() => setPanel("help")}>
            <HelpCircle size={21} />
            <span>Help</span>
          </button>
          {!preview && (
            <form method="post" action="/auth/sign-out">
              <button aria-label="Sign out">
                <LogOut size={20} />
                <span>Sign out</span>
              </button>
            </form>
          )}
        </div>
      </aside>
      <div className="workspace-content">
        <header className="workspace-header">
          <div className="workspace-breadcrumb">
            <span className="workspace-badge">
              <Code2 size={18} />
            </span>
            <Link href="/">GFG MIET</Link>
            <span className="breadcrumb-slash">/</span>
            <strong>
              {active === "profile"
                ? "Your profile"
                : active === "settings"
                  ? "Settings"
                  : active === "admin"
                    ? "Organizer workspace"
                    : active === "learning"
                      ? "Your learning"
                      : active === "leaderboard"
                        ? "Leaderboard"
                      : "Overview"}
            </strong>
          </div>
          <div className="workspace-header-actions">
            <a
              className="practice-top"
              href="https://www.geeksforgeeks.org/explore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Practice on GFG <ArrowUpRight size={15} />
            </a>
            <button
              className="icon-button"
              aria-label="Practice updates"
              onClick={() => setPanel("updates")}
            >
              <HelpCircle size={19} />
            </button>
            <Link
              className="avatar-button"
              href={route("profile")}
              aria-label={`${initials} · Your profile`}
            >
              {initials}
            </Link>
          </div>
        </header>
        {preview && (
          <div className="preview-banner">
            <strong>Illustrative preview · sample data</strong>
            <span>Development only. No real student account.</span>
          </div>
        )}
        {children}
        <footer className="workspace-footer">
          <span>
            {member.is_admin ? "Private organizer workspace" : "MIET community"}{" "}
            · Your email stays private
          </span>
          <Link href="/privacy">Privacy & data</Link>
        </footer>
      </div>
      <nav
        className="workspace-mobile-nav"
        aria-label="Mobile workspace navigation"
      >
        {links.slice(0, 3).map((l) => (
          <Link
            href={l.path}
            aria-current={active === l.key ? "page" : undefined}
            key={l.key}
          >
            <l.icon size={21} />
            <span>{l.name === "Leaderboard" ? "Ranks" : l.name}</span>
          </Link>
        ))}
        <button onClick={() => setPanel("more")} aria-label="More">
          <MoreHorizontal size={21} />
          <span>More</span>
        </button>
      </nav>
      <Dialog
        title={
          panel === "more"
            ? "Your workspace menu"
            : panel === "help"
              ? "Your workspace, explained"
              : "Practice updates"
        }
        open={!!panel}
        onClose={() => setPanel(null)}
        drawer
      >
        {panel === "more" ? (
          <nav className="more-menu" aria-label="More workspace links">
            <Link href={route("profile")}>
              <UserRound />
              Your profile
            </Link>
            <Link href="/settings">
              <Settings2 />
              Settings
            </Link>
            <button onClick={() => setPanel("help")}>
              <HelpCircle />
              Workspace help
            </button>
            {member.is_admin && (
              <Link href="/admin">
                <ListChecks />
                Organizer queue
              </Link>
            )}
            {!preview && (
              <form method="post" action="/auth/sign-out">
                <button>
                  <LogOut />
                  Sign out
                </button>
              </form>
            )}
          </nav>
        ) : (
          <div className="help-content">
            <p>
              This is your private space for GFG practice and learning. Your
              score and solved list come from a verified profile connection.
            </p>
            <h3>Progress with context</h3>
            <p>
              Charts use saved daily snapshots. Blank dates mean there was no
              sync, and are not a measure of practice activity.
            </p>
            <p>
              Profile control and matching college email are reviewed
              independently. Public leaderboard visibility is your choice.
            </p>
            <div className="subtle-note">
              Automatic refreshes are limited to once every30 minutes when GFG
              sync is configured. Your last good snapshot stays available during
              an outage.
            </div>
            <a className="button" href="mailto:gfg.campus.body.miet@gmail.com">
              Ask the campus body <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </Dialog>
    </div>
  );
}
