"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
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
function closeNavigation(header: HTMLElement | null) {
  header?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(menu => { menu.open = false; });
}
export function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const account=usePublicAccount();
  useEffect(() => {
    const dismissOutside = (event: PointerEvent) => {
      header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(menu => {
        if (!menu.contains(event.target as Node)) menu.open = false;
      });
    };
    const dismissOnResize = () => closeNavigation(header.current);
    document.addEventListener("pointerdown", dismissOutside);
    window.addEventListener("resize", dismissOnResize);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      window.removeEventListener("resize", dismissOnResize);
    };
  }, []);
  useEffect(() => { closeNavigation(header.current); }, [pathname]);
  return (
    <header
      ref={header}
      className="site-header"
      onClick={event => { if ((event.target as Element).closest("a")) closeNavigation(header.current); }}
      onBlur={event => {
        const menu = (event.target as Element).closest<HTMLDetailsElement>("details");
        if (menu && !menu.contains(event.relatedTarget)) menu.open = false;
      }}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        const menu = (event.target as Element).closest<HTMLDetailsElement>("details[open]");
        if (menu) { menu.open = false; menu.querySelector("summary")?.focus(); }
      }}
    >
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <details
            className="nav-dropdown"
            name="gfg-miet-navigation"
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
            name="gfg-miet-navigation"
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
          className="mobile-nav"
          name="gfg-miet-navigation"
        >
          <summary aria-label="Open navigation">
            <Menu size={23} />
          </summary>
          <nav
            aria-label="Mobile navigation"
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
