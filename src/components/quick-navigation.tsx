"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { roadmaps } from "@/content/roadmaps";
import { Dialog } from "./dialog";
import { SoundToggle } from "./preferences/sound-toggle";
import { playInterfaceSound } from "@/lib/interface-sounds";
const pages = [
  { title: "Community home", url: "/" },
  { title: "Your workspace", url: "/dashboard" },
  { title: "Your profile", url: "/profile" },
  { title: "Your learning", url: "/learning" },
  { title: "Free courses", url: "/courses" },
  { title: "Roadmaps", url: "/roadmaps" },
  { title: "Campus leaderboard", url: "/leaderboard" },
  { title: "Campus events", url: "/events" },
  { title: "Meet our team", url: "/team" },
  { title: "Settings", url: "/settings" },
  ...roadmaps.map((r) => ({ title: r.title, url: `/roadmaps/${r.slug}` })),
];
export function QuickNavigation() {
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState("");
  function show() {
    setQuery("");
    setOpen(true);
    playInterfaceSound("select");
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        !(e.ctrlKey || e.metaKey) ||
        e.key.toLowerCase() !== "k" ||
        (e.target instanceof HTMLElement &&
          e.target.closest('input,textarea,select,[contenteditable="true"]'))
      )
        return;
      e.preventDefault();
      setQuery("");
      setOpen(true);
      playInterfaceSound("select");
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <button
        className="quick-nav-trigger icon-button"
        aria-label="Open quick navigation"
        onClick={show}
      >
        <Search size={20} />
      </button>
      <Dialog
        title="Go somewhere good"
        open={open}
        onClose={() => setOpen(false)}
      >
        <label className="quick-search">
          Find a page or learning path
          <input
            autoComplete="off"
            value={query}
            maxLength={80}
            placeholder="Try React, events or your profile"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <nav className="quick-results" aria-label="Quick navigation results">
          {pages
            .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
            .map((p) => (
              <Link
                key={p.url}
                href={p.url}
                onClick={() => {
                  setOpen(false);
                  playInterfaceSound("select");
                }}
              >
                {p.title}
                <ArrowUpRight size={17} />
              </Link>
            ))}
        </nav>
        {!pages.some((p) =>
          p.title.toLowerCase().includes(query.toLowerCase()),
        ) && <p>No matching pages. Try another word.</p>}
        <SoundToggle />
      </Dialog>
    </>
  );
}
