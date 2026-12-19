import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { event } from "@/content/events";

export const metadata = {
  title: "Events",
  description: "Explore GeeksforGeeks Campus Body MIET events and results from past competitions.",
};

export default function Page() {
  return (
    <main id="main" className="event-archive">
      <div className="archive-banner">
        <div className="archive-inner">
          <h1>Events</h1>
          <p>Explore campus coding events and find results from past competitions.</p>
        </div>
      </div>
      <section className="archive-inner archive-list" aria-label="Past events">
        <article className="archive-event">
          <div>
            <p>Past event · {event.period}</p>
            <h2>{event.name}</h2>
            <p>{event.teams} teams · {event.registrations} registrations</p>
          </div>
          <Link className="text-link" href="/events/geeks2code-2026">
            View event and results <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </article>
      </section>
    </main>
  );
}
