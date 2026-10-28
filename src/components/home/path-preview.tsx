"use client";
import Link from "next/link";
import {MemberAction} from "../account-actions";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Layers3,
  Users2,
  BookOpen,
  ShieldCheck,
  Check,
  Compass,
} from "lucide-react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Dialog } from "@/components/dialog";
import { event } from "@/content/events";
type Path = "practice" | "build" | "community";
const content = {
  practice: {
    label: "A SOLID PLACE TO START",
    title: "Start with arrays",
    text: "Learn indexing, traversal and the patterns behind your first confident solutions.",
    tag: "DSA foundations",
    href: "/roadmaps/dsa-foundations",
    action: "Explore the roadmap",
    topics: ["Arrays & strings", "Problem patterns", "Practice"],
  },
  build: {
    label: "TURN AN IDEA INTO SOMETHING REAL",
    title: "Build a campus event page",
    text: "Work through HTML, responsive layouts and JavaScript with a project you can share.",
    tag: "Web foundations",
    href: "/roadmaps/web-foundations",
    action: "Start building",
    topics: ["Responsive design", "JavaScript", "Ship a project"],
  },
  community: {
    label: "A CAMPUS THAT BUILDS TOGETHER",
    title: event.name,
    text: "Big ideas, real projects and a community coming together for our online hackathon.",
    tag: "Completed event",
    href: "/events/geeks2code-2026",
    action: "Explore the story",
    topics: [
      `${event.registrations} registrations`,
      `${event.teams} teams`,
      "2026 edition",
    ],
  },
};
export function PathPreview() {
  const [path, setPath] = useState<Path>("practice"),
    [open, setOpen] = useState(false),
    reduced = useReducedMotion(),
    item = content[path],
    Icon = path === "practice" ? Code2 : path === "build" ? Layers3 : Users2;
  return (
    <>
      <div className="path-preview" aria-label="Explore your campus workspace">
        <div className="path-preview-header">
          <span>
            <span className="status-dot" />
            FIND YOUR NEXT STEP
          </span>
          <Compass size={18} />
        </div>
        <SegmentedControl<Path>
          label="Choose your path"
          value={path}
          onChange={setPath}
          options={[
            { value: "practice", label: "Practice" },
            { value: "build", label: "Build" },
            { value: "community", label: "Community" },
          ]}
        />
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={path}
            className="path-main-card"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? {} : { opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            <div className="path-card-top">
              <span className="path-icon">
                <Icon size={26} />
              </span>
              <span className="pill neutral">{item.tag}</span>
            </div>
            <span className="micro-label">{item.label}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <div className="path-topics">
              {item.topics.map((t) => (
                <span key={t}>
                  <Check size={12} />
                  {t}
                </span>
              ))}
            </div>
            <Link className="path-primary-link" href={item.href}>
              {item.action}
              <ArrowUpRight size={20} />
            </Link>
          </motion.div>
        </AnimatePresence>
        <div className="path-support-grid">
          <a
            href="https://www.geeksforgeeks.org/explore"
            target="_blank"
            rel="noopener noreferrer"
            className="path-support-card"
          >
            <Code2 size={20} />
            <strong>Make one problem count.</strong>
            <span>
              Practice on GFG <ArrowUpRight size={15} />
            </span>
          </a>
          <button className="path-support-card" onClick={() => setOpen(true)}>
            <ShieldCheck size={20} />
            <strong>Your effort, in focus.</strong>
            <span>
              Preview the workspace <ArrowUpRight size={15} />
            </span>
          </button>
        </div>
        <p className="path-preview-note">
          <BookOpen size={14} />A path for every starting point.
        </p>
      </div>
      <Dialog
        title="Your coding workspace"
        open={open}
        onClose={() => setOpen(false)}
      >
        <div className="product-tour">
          <span className="pill">BUILT FOR MIET</span>
          <h3>
            Your practice.
            <br />
            Your next chapter.
          </h3>
          <p>
            A private profile for your GFG coding score, solved problems and
            saved learning.
          </p>
          <div className="tour-feature">
            <Code2 size={22} />
            <div>
              <strong>Connect your own GFG profile</strong>
              <p>
                Profile control and matching college email are checked before
                data is published.
              </p>
            </div>
          </div>
          <div className="tour-feature">
            <ShieldCheck size={22} />
            <div>
              <strong>Real progress, clearly labeled</strong>
              <p>
                Verified imports or configured refreshes show when data was
                reviewed or fetched. Blank history stays blank.
              </p>
            </div>
          </div>
          <div className="tour-feature">
            <BookOpen size={22} />
            <div>
              <strong>Keep learning with direction</strong>
              <p>
                Follow roadmaps, save useful resources and choose whether to
                join the campus leaderboard.
              </p>
            </div>
          </div>
          <MemberAction className="button" guestLabel="Join with MIET email"><ArrowRight size={17}/></MemberAction>
        </div>
      </Dialog>
    </>
  );
}
