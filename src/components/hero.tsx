import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { event } from "@/content/events";

export function Hero() {
  return (
    <>
      <section className="mint-hero" aria-labelledby="home-title">
        <div className="mint-hero-copy">
          <h1 id="home-title">
            GeeksforGeeks <span>Campus Body MIET</span>
          </h1>
          <p>Meet other coders at MIET, practice together and compete in campus coding events.</p>
          <Link className="button" href="/events">
            Explore events <ArrowDown size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="featured-event" aria-labelledby="featured-event-title">
        <div>
          <p>Past event · {event.period}</p>
          <h2 id="featured-event-title">{event.name}</h2>
        </div>
        <p className="featured-event-metrics">
          <span>{event.teams} teams</span>
          <span aria-hidden="true">·</span>
          <span>{event.registrations} registrations</span>
        </p>
        <Link className="text-link" href="/events/geeks2code-2026#results">
          View results <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
