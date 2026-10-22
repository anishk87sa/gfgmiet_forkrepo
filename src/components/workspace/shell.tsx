"use client";
import Link from "next/link";
import {
  LayoutDashboard,
  UserRound,
  Trophy,
  BookOpen,
  Settings2,
  LogOut,
  ArrowUpRight,
  Bell,
  HelpCircle,
  Code2,
  ShieldCheck,
  ListChecks,
} from "lucide-react";
import { useState } from "react";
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
  active?: "dashboard" | "profile" | "settings" | "admin";
  preview?: boolean;
  children: React.ReactNode;
}) {
  const [panel, setPanel] = useState<"help" | "updates" | null>(null),
    route = (name: string) =>
      preview
        ? `/preview/workspace${name === "profile" ? "?view=profile" : ""}`
        : `/${name}`;
  const links = [
    {
      name: "Overview",
      path: route("dashboard"),
      icon: LayoutDashboard,
      key: "dashboard",
    },
    {
      name: "Your profile",
      path: route("profile"),
      icon: UserRound,
      key: "profile",
    },
    {
      name: "Leaderboard",
      path: "/leaderboard",
      icon: Trophy,
      key: "leaderboard",
    },
    { name: "Resources", path: "/resources", icon: BookOpen, key: "resources" },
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
              aria-label={l.name}
              aria-current={active === l.key ? "page" : undefined}
              className={active === l.key ? "is-active" : ""}
              key={l.name}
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
              <Code2 size={15} />
            </span>
            <Link href="/">GFG MIET</Link>
            <span>/</span>
            <strong>
              {active === "profile"
                ? "Your profile"
                : active === "settings"
                  ? "Settings"
                  : active === "admin"
                    ? "Organizer workspace"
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
              Practice on GFG <ArrowUpRight size={14} />
            </a>
            <button
              className="icon-button"
              aria-label="Practice updates"
              onClick={() => setPanel("updates")}
            >
              <Bell size={18} />
            </button>
            <button
              className="icon-button"
              aria-label="Workspace help"
              onClick={() => setPanel("help")}
            >
              <HelpCircle size={18} />
            </button>
            <Link
              className="avatar-button"
              href={route("profile")}
              aria-label={`${member.display_name
                .split(" ")
                .map((x) => x[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()} · Your profile`}
            >
              <span aria-hidden="true">
                {member.display_name
                  .split(" ")
                  .map((x) => x[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </span>
            </Link>
          </div>
        </header>
        {preview && (
          <div className="preview-banner">
            <strong>Illustrative preview · sample data</strong>{" "}
            <span>
              Development only. No student account is being impersonated.
            </span>
          </div>
        )}
        {children}
        <footer className="workspace-footer">
          <span>
            <ShieldCheck size={13} />{" "}
            {member.is_admin ? "Private workspace" : "MIET community"} · Your
            email stays private
          </span>
          <Link href="/privacy">Privacy & data</Link>
        </footer>
      </div>
      <Dialog
        title={
          panel === "help" ? "Your workspace, explained" : "Practice updates"
        }
        open={!!panel}
        onClose={() => setPanel(null)}
        drawer
      >
        <div className="help-content">
          {panel === "help" ? (
            <>
              <p>
                This is your private space for GFG practice. Your score and
                solved list come from your linked GFG profile.
              </p>
              <h3>A few useful things</h3>
              <p>
                Progress charts start from your saved daily snapshots. Empty
                dates are not counted as practice activity.
              </p>
              <p>
                Your GFG connection is reviewed for profile control and matching
                college email. Public leaderboard visibility is optional.
              </p>
              <a className="button" href="mailto:gfg@miet.ac.in">
                Ask the campus body <ArrowUpRight size={16} />
              </a>
            </>
          ) : (
            <>
              <p>
                Refresh your GFG account from the overview to fetch its latest
                available practice data.
              </p>
              <div className="subtle-note">
                Refreshes are available every 30 minutes. If GFG is unavailable,
                your last good snapshot remains safe.
              </div>
              <p>No promotional notifications. Just your practice.</p>
            </>
          )}
        </div>
      </Dialog>
    </div>
  );
}
