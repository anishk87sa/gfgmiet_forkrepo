"use client";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { Brand } from "./brand";
function Links() {
  return (
    <>
      <Link href="/#about">About</Link>
      <Link href="/events">Events</Link>
      <details className="team-nav">
        <summary>
          Our team <ChevronDown size={12} />
        </summary>
        <div className="submenu">
          <Link href="/team#core-team">Core team</Link>
          <Link href="/team#volunteers">Volunteers</Link>
        </div>
      </details>
      <Link href="/leaderboard">Leaderboard</Link>
      <Link href="/resources">Resources</Link>
    </>
  );
}
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Links />
        </nav>
        <Link className="button small header-join" href="/join">
          Join the community <ArrowUpRight size={15} />
        </Link>
        <details
          className="mobile-nav"
          onKeyDown={(e) => {
            if (e.key === "Escape") e.currentTarget.open = false;
          }}
        >
          <summary aria-label="Open navigation">
            <Menu size={23} />
          </summary>
          <nav aria-label="Mobile navigation">
            <Links />
            <Link className="button" href="/join">
              Join with MIET email <ArrowUpRight size={16} />
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
