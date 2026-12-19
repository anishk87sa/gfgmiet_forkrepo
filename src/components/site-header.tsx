"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { Brand } from "./brand";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
];
const learningLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/resources", label: "Resources" },
  { href: "/learning", label: "Saved learning" },
];

function NavigationLinks({
  links,
  pathname,
}: {
  links: { href: string; label: string }[];
  pathname: string;
}) {
  return links.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
      {label}
    </Link>
  ));
}

function closeNavigation(header: HTMLElement | null) {
  header?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((menu) => {
    menu.open = false;
  });
}

export function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const learningPage = learningLinks.some(({ href }) =>
    pathname === href || pathname.startsWith(href + "/"),
  );

  useEffect(() => {
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target))
        closeNavigation(header.current);
    };
    const dismiss = () => closeNavigation(header.current);
    document.addEventListener("pointerdown", dismissOutside);
    window.addEventListener("resize", dismiss);
    window.addEventListener("popstate", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      window.removeEventListener("resize", dismiss);
      window.removeEventListener("popstate", dismiss);
    };
  }, []);

  useEffect(() => {
    if (previousPath.current !== pathname) closeNavigation(header.current);
    previousPath.current = pathname;
  }, [pathname]);

  return (
    <header
      className="site-header"
      ref={header}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) closeNavigation(header.current);
      }}
      onBlur={(event) => {
        const menu = (event.target as Element).closest<HTMLDetailsElement>("details");
        if (menu && !menu.contains(event.relatedTarget)) menu.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const menu = (event.target as Element).closest<HTMLDetailsElement>("details[open]");
        if (menu) {
          menu.open = false;
          menu.querySelector("summary")?.focus();
        }
      }}
    >
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavigationLinks links={primaryLinks} pathname={pathname} />
          <details className="nav-dropdown">
            <summary className={learningPage ? "nav-active" : undefined}>
              Learn <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div className="submenu">
              <NavigationLinks links={learningLinks} pathname={pathname} />
            </div>
          </details>
          <Link href="/#contact">Contact</Link>
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Open navigation">
            Menu <Menu size={20} aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile navigation">
            <NavigationLinks links={primaryLinks} pathname={pathname} />
            <span className="nav-group-label">Learn</span>
            <NavigationLinks links={learningLinks} pathname={pathname} />
            <Link href="/#contact">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
