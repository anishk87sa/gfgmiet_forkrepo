import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { event, winners } from "@/content/events";

export const metadata = {
  title: event.name,
  description: "Results and winning teams from Geeks2Code 2026, the online hackathon by GeeksforGeeks Campus Body MIET and Geek Room.",
};

export default function Page() {
  return (
    <main id="main" className="event-archive">
      <div className="archive-banner">
        <div className="archive-inner">
          <Link className="text-link archive-back" href="/events">
            <ArrowLeft size={16} aria-hidden="true" /> Back to events
          </Link>
          <h1>{event.name}</h1>
          <p>An online hackathon organized by GeeksforGeeks Campus Body MIET with {event.collaborator}.</p>
          <ul className="archive-facts" aria-label="Event details">
            <li>{event.period}</li>
            <li><strong>{event.teams}</strong> teams</li>
            <li><strong>{event.registrations}</strong> registrations</li>
            <li>Registration closed</li>
          </ul>
          <Link className="button" href="#results">
            View results <ArrowDown size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <section className="archive-inner archive-section" id="results" aria-labelledby="results-title">
        <h2 id="results-title">Winning teams</h2>
        <p>Results announced on {event.resultDate}. Two teams shared second place with the same score.</p>
        <ul className="archive-winners">
          {winners.map((winner) => (
            <li key={winner.team}>
              <span>{winner.label}</span>
              <div>
                <h3>{winner.team}</h3>
                <p>{winner.institute}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="archive-inner archive-section" aria-labelledby="event-format">
        <h2 id="event-format">Event format</h2>
        <p>
          Registration ran on Unstop from 24 August to 10 September 2026.
          Teams of two to six members moved through ideation, development,
          and evaluation under the theme “Code · Build · Chill”.
        </p>
      </section>
      <section className="archive-inner archive-section" aria-labelledby="event-support">
        <h2 id="event-support">Event supporters</h2>
        <ul className="archive-support">
          <li><strong>XYZ</strong> offered domains to participants.</li>
          <li><strong>CodeCrafters</strong> offered learning memberships to winners.</li>
          <li><strong>InterviewBuddy</strong> offered interview preparation benefits.</li>
        </ul>
        <p>Benefits were subject to the partners’ original terms. The archive provides no redemption links.</p>
      </section>
    </main>
  );
}
