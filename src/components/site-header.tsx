"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, ChevronDown, Menu, ArrowRight } from "lucide-react";
import { Brand } from "./brand";
import {MemberAction,usePublicAccount} from "./account-actions";
function CommunityLinks() {
  return (
    <>
      <Link href="/#about">About the community</Link>
      <Link href="/events">Events</Link>
      <span className="nav-group-label">Our team</span>
      <Link href="/team#core-team">Core team</Link>
      <Link href="/team#volunteers">Volunteers</Link>
    </>
  );
}
function LearningLinks() {
  return (
    <>
      <Link href="/courses">Courses</Link>
      <Link href="/roadmaps">Roadmaps</Link>
      <Link href="/resources">Resources</Link>
    </>
  );
}
export function SiteHeader() {
  const mobile = useRef<HTMLDetailsElement>(null);
  const account=usePublicAccount();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <details
            className="nav-dropdown"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.currentTarget.open = false;
                e.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary>
              Community <ChevronDown size={14} />
            </summary>
            <div className="submenu">
              <CommunityLinks />
            </div>
          </details>
          <details
            className="nav-dropdown"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.currentTarget.open = false;
                e.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary>
              Learn <ChevronDown size={14} />
            </summary>
            <div className="submenu">
              <LearningLinks />
            </div>
          </details>
          <Link href="/events">Events</Link>
          <Link href="/leaderboard">Leaderboard</Link>
        </nav>
        <div className="public-header-actions">
          {account==="guest" && <Link className="workspace-entry" href="/sign-in" prefetch={false}>
            Sign in <ArrowRight size={15} />
          </Link>}
          <MemberAction className="button small header-join" guestLabel="Join the community">
            <ArrowUpRight size={16}/>
          </MemberAction>
        </div>
        <details
          ref={mobile}
          className="mobile-nav"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.currentTarget.open = false;
              e.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary aria-label="Open navigation">
            <Menu size={23} />
          </summary>
          <nav
            aria-label="Mobile navigation"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a") && mobile.current)
                mobile.current.open = false;
            }}
          >
            <span className="nav-group-label">Community</span>
            <CommunityLinks />
            <span className="nav-group-label">Learn</span>
            <LearningLinks />
            <Link href="/leaderboard">Leaderboard</Link>
            <MemberAction className="button" guestLabel="Join with MIET email"><ArrowUpRight size={16}/></MemberAction>
          </nav>
        </details>
      </div>
    </header>
  );
}
