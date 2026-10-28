import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import {MemberAction} from "./account-actions";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Brand />
            <p>
              Curiosity brings us here.
              <br />
              Community takes us further.
            </p>
          </div>
          <div>
            <span className="eyebrow">EXPLORE</span>
            <Link href="/events">Our events</Link>
            <Link href="/team">Meet the team</Link>
            <Link href="/roadmaps">Learning roadmaps</Link>
            <Link href="/courses">Free courses</Link>
            <Link href="/resources">Learning resources</Link>
          </div>
          <div>
            <span className="eyebrow">KEEP GROWING</span>
            <Link href="/leaderboard">Campus leaderboard</Link>
            <a
              href="https://www.geeksforgeeks.org/explore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Practice on GFG <ArrowUpRight size={13} />
            </a>
            <MemberAction guestLabel="Become a member"/>
            <a href="mailto:gfg.campus.body.miet@gmail.com">gfg.campus.body.miet@gmail.com</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 GeeksforGeeks Campus Body · MIET</span>
          <span>Built for the people who build.</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
