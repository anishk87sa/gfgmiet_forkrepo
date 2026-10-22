"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  LayoutDashboard,
  Code2,
  Trophy,
  ArrowUpRight,
  ShieldCheck,
  UserRound,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Dialog } from "./dialog";
export function ProductPreview() {
  const [open, setOpen] = useState(false),
    [tab, setTab] = useState<"overview" | "profile">("overview"),
    reduced = useReducedMotion();
  return (
    <>
      <motion.div
        className="product-preview"
        initial={false}
        whileHover={reduced ? {} : { y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <div className="preview-topbar">
          <span>
            <Code2 size={17} /> YOUR CODING SPACE
          </span>
          <span className="pill">MIET</span>
        </div>
        <div className="preview-layout">
          <div className="preview-icon-rail">
            <LayoutDashboard />
            <UserRound />
            <Trophy />
          </div>
          <div className="preview-body">
            <div className="preview-title">
              <span>{tab === "overview" ? "Overview" : "Your profile"}</span>
              <div>
                <button
                  aria-label="Preview overview"
                  aria-pressed={tab === "overview"}
                  onClick={() => setTab("overview")}
                >
                  <LayoutDashboard size={14} />
                </button>
                <button
                  aria-label="Preview profile"
                  aria-pressed={tab === "profile"}
                  onClick={() => setTab("profile")}
                >
                  <UserRound size={14} />
                </button>
              </div>
            </div>
            <div className="preview-stat-row">
              <div>
                <span>CODING SCORE</span>
                <strong>—</strong>
              </div>
              <div>
                <span>PROBLEMS SOLVED</span>
                <strong>—</strong>
              </div>
              <div>
                <span>YOUR COMMUNITY</span>
                <strong>
                  MIET
                  <span className="status-dot" />
                </strong>
              </div>
            </div>
            <div className="preview-progress">
              <div>
                <span>
                  {tab === "overview"
                    ? "Practice progress"
                    : "Made for your next chapter"}
                </span>
                <span>GFG CONNECTED</span>
              </div>
              <BarChart3 size={30} />
              <h3>
                {tab === "overview"
                  ? "Your first sync starts the story."
                  : "Your work deserves a home."}
              </h3>
              <p>
                {tab === "overview"
                  ? "Real scores. Saved progress. One place to keep going."
                  : "A personal profile for your coding journey."}
              </p>
            </div>
            <div className="preview-status">
              <ShieldCheck size={14} />
              <span>College email verified. Your data stays yours.</span>
              <CheckCircle2 size={14} />
            </div>
          </div>
        </div>
        <button className="preview-open" onClick={() => setOpen(true)}>
          Preview the workspace <ArrowUpRight size={17} />
        </button>
      </motion.div>
      <Dialog
        title="Your coding workspace"
        open={open}
        onClose={() => setOpen(false)}
      >
        <div className="product-tour">
          <span className="pill">BUILT FOR MIET</span>
          <h3>
            Less scattered.
            <br />
            More focused.
          </h3>
          <p>
            Your personal profile connects your GFG practice with the community
            around you.
          </p>
          {[
            {
              icon: Code2,
              title: "Your GFG practice, in one place",
              text: "Coding score, solved problems and difficulty breakdown fetched from your linked GFG account.",
            },
            {
              icon: BarChart3,
              title: "Progress that means something",
              text: "Your saved daily snapshots become an interactive progress chart. Blank dates stay blank.",
            },
            {
              icon: ShieldCheck,
              title: "Your identity. Your choice.",
              text: "College-only membership, reviewed GFG linking and optional public leaderboard visibility.",
            },
          ].map((x) => (
            <div className="tour-feature" key={x.title}>
              <x.icon size={21} />
              <div>
                <strong>{x.title}</strong>
                <p>{x.text}</p>
              </div>
            </div>
          ))}
          <Link className="button" href="/join">
            Make this your space <ArrowRight size={16} />
          </Link>
          <small>
            This preview contains no student statistics. Your real progress
            appears after a verified account connection.
          </small>
        </div>
      </Dialog>
    </>
  );
}
