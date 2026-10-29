import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";
export function EventCard() {
  return (
    <Link href="/events/geeks2code-2026" className="event-card">
      <div className="event-poster">
        <div className="poster-top">
          <span>GFG MIET × GEEK ROOM</span>
          <span>2026 EDITION</span>
        </div>
        <span className="poster-code">{"{ g2c }"}</span>
        <div className="poster-bottom">
          <strong>
            CODE.
            <br />
            BUILD.
            <br />
            CHILL.
          </strong>
          <span>
            IDEAS INTO
            <br />
            REALITY. <ArrowUpRight size={30} />
          </span>
        </div>
      </div>
      <div className="event-copy">
        <div className="event-meta">
          <span className="badge">COMPLETED</span>
          <span>
            <Globe2 size={13} /> Online hackathon
          </span>
        </div>
        <h3>
          Geeks2Code 2026 <ArrowUpRight size={26} />
        </h3>
        <p>
          Big ideas. Real projects. An entire community building what comes
          next.
        </p>
        <div className="event-card-stats">
          <span>
            <strong>2,250</strong>{" "}registrations
          </span>
          <span>
            <strong>731</strong>{" "}registered teams
          </span>
          <span>
            <strong>12–21 Sep</strong>{" "}2026
          </span>
        </div>
        <span className="text-link">
          Explore the story <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}
