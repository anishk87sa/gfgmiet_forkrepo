import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe2,
  CalendarDays,
  Users2,
} from "lucide-react";
import { winners } from "@/content/events";
export const metadata = { title: "Geeks2Code 2026" };
export default function Page() {
  return (
    <main id="main" className="container page-main">
      <Link className="text-link muted" href="/events">
        <ArrowLeft size={16} /> Back to events
      </Link>
      <div className="event-detail-hero">
        <div>
          <span className="eyebrow">THE FIRST CHAPTER. A LASTING IMPACT.</span>
          <h1>
            Geeks2Code
            <br />
            <span>2026.</span>
          </h1>
          <p>CODE · BUILD · CHILL</p>
          <span className="badge">Registration closed</span>
        </div>
        <div className="event-detail-symbol" aria-hidden="true">
          {"{g2c}"}
        </div>
      </div>
      <div className="event-facts">
        <span>
          <Globe2 />
          Online technical hackathon
        </span>
        <span>
          <CalendarDays />
          12–21 September 2026
        </span>
        <span>
          <Users2 />
          Teams of 2–6 members
        </span>
      </div>
      <div className="story-grid">
        <div>
          <span className="eyebrow">FROM “WHAT IF” TO “WE BUILT IT”</span>
          <h2>
            Ten days.
            <br />A world of possibility.
          </h2>
        </div>
        <div>
          <p>
            Geeks2Code 2026 brought students and developers together to turn
            practical ideas into working projects. Organized by GeeksforGeeks
            Campus Body MIET in collaboration with Geek Room, the online
            hackathon was a space to collaborate, experiment and put technical
            skills to work.
          </p>
          <p>
            Registration ran on Unstop from 24 August to 10 September 2026.
            Teams moved through ideation, development and evaluation, with final
            results announced on 22 September 2026.
          </p>
          <div className="story-stats">
            <div>
              <strong>2,250</strong>
              <span>Registrations</span>
            </div>
            <div>
              <strong>731</strong>
              <span>Registered teams</span>
            </div>
          </div>
        </div>
      </div>
      <section className="section" id="results">
        <span className="eyebrow">THE FINISH LINE</span>
        <h2>Meet the winning teams.</h2>
        <p className="muted">
          Results announced on 22 September 2026. Two teams shared second place
          with the same score.
        </p>
        <div className="winner-list">
          {winners.map((w) => (
            <div className="winner" key={w.team}>
              <span className="winner-number">{w.position}</span>
              <div>
                <span className="eyebrow">{w.label}</span>
                <h3>{w.team}</h3>
                <p>{w.institute}</p>
              </div>
              <ArrowUpRight size={22} />
            </div>
          ))}
        </div>
      </section>
      <section className="support-section">
        <span className="eyebrow">SUPPORT THAT MADE A DIFFERENCE</span>
        <h2>Good things happen together.</h2>
        <p>Historical supporters of Geeks2Code 2026.</p>
        <div className="supporters">
          <span>
            XYZ<small>Domains for participants</small>
          </span>
          <span>
            CodeCrafters<small>Learning memberships for winners</small>
          </span>
          <span>
            InterviewBuddy<small>Interview preparation benefits</small>
          </span>
        </div>
        <small className="muted">
          Event benefits were subject to the partners’ original terms. This
          archive does not offer current redemptions.
        </small>
      </section>
    </main>
  );
}
