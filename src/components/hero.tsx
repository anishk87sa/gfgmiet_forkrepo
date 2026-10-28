import Link from "next/link";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import { PathPreview } from "./home/path-preview";
import {MemberAction} from "./account-actions";
export function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="status-dot" />
          GEEKSFORGEEKS CAMPUS BODY · MIET
        </div>
        <h1>
          Your next
          <br />
          breakthrough
          <br />
          <span>starts at MIET.</span>
        </h1>
        <p>
          Practice DSA, build real projects, and learn with the GeeksforGeeks
          Campus Body at MIET.
        </p>
        <div className="hero-actions">
          <MemberAction className="button" guestLabel="Join with MIET email"><ArrowUpRight size={18}/></MemberAction>
          <Link className="text-link" href="/roadmaps">
            Explore learning paths <ArrowRight size={17} />
          </Link>
        </div>
        <div className="hero-proof">
          <ShieldCheck size={16} />
          <span>MIET students. Free learning. Shared ambition.</span>
        </div>
      </div>
      <PathPreview />
    </section>
  );
}
