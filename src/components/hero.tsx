import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Terminal,
  Code2,
  Sparkles,
} from "lucide-react";
export function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow">
          <span className="status-dot" /> A COMMUNITY FOR THE CURIOUS
        </div>
        <h1>
          Your campus.
          <br />
          Your coding
          <br />
          <span>community.</span>
        </h1>
        <p>
          A little curiosity. A lot of possibility. Learn to code, build things
          that matter, and find your people at GeeksforGeeks Campus Body MIET.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/join">
            Join with MIET email <ArrowUpRight size={18} />
          </Link>
          <a className="text-link" href="#about">
            Explore the community <ArrowDown size={16} />
          </a>
        </div>
        <div className="hero-footnote">
          <span className="mini-code">&lt;/&gt;</span>
          <span>
            From your first line of code
            <br />
            <strong>to your next big thing.</strong>
          </span>
        </div>
      </div>
      <div className="hero-art" aria-label="An illustrated coding workspace">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <span className="art-cross cross-one">+</span>
        <span className="art-cross cross-two">+</span>
        <div className="floating-tag tag-top">
          <span className="status-dot" /> learn. build. belong.
        </div>
        <div className="code-window">
          <div className="window-top">
            <span />
            <span />
            <span />
            <span className="window-filename">your-next-chapter.ts</span>
            <Terminal size={13} />
          </div>
          <div className="code-body">
            <span className="code-comment">
              {"// start somewhere. go anywhere."}
            </span>
            <div>
              <span className="code-purple">const</span>{" "}
              <span className="code-white">you</span> = {"{"}
            </div>
            <div className="indent">
              curiosity: <span className="code-green">true</span>,
            </div>
            <div className="indent">
              possibilities: <span className="code-green">Infinity</span>,
            </div>
            <div className="indent">
              community: <span className="code-lime">&apos;GFG MIET&apos;</span>
            </div>
            <div>{"};"}</div>
            <br />
            <div className="code-white">
              you.<span className="code-lime">buildSomething</span>();
              <span className="cursor" />
            </div>
          </div>
          <div className="window-bottom">
            <span>
              <span className="status-dot" /> Ready when you are
            </span>
            <span>EXAMPLE CODE</span>
          </div>
        </div>
        <div className="art-block">
          <Code2 size={65} strokeWidth={1.4} />
          <span>
            MAKE IT
            <br />
            HAPPEN.
          </span>
          <span className="block-number">01 / ∞</span>
        </div>
        <div className="floating-tag tag-bottom">
          <div className="tag-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <strong>Better, together.</strong>
            <small>Your next chapter starts here.</small>
          </div>
          <ArrowUpRight size={18} />
        </div>
        <span className="art-label">
          MIET / THE BUILDERS&apos; SIDE OF CAMPUS
        </span>
      </div>
    </section>
  );
}
