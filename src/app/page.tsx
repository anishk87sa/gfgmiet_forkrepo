import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Users2,
  ArrowRight,
  Terminal,
  Trophy,
  BookOpen,
} from "lucide-react";
import { Reveal } from "@/components/motion";
import { Hero } from "@/components/hero";
import { SectionTitle } from "@/components/section-title";
import { EventCard } from "@/components/event-card";
export default function Page() {
  return (
    <main id="main">
      <Hero />
      <div className="impact-strip">
        <div className="container impact-inner">
          <span className="impact-caption">
            SMALL CAMPUS.
            <br />
            <strong>BIG POSSIBILITIES.</strong>
          </span>
          <div>
            <strong>
              2,250<span>+</span>
            </strong>
            <small>Geeks2Code registrations</small>
          </div>
          <div>
            <strong>731</strong>
            <small>Teams that showed up to build</small>
          </div>
          <span className="impact-note">
            One community.
            <br />
            Countless next chapters. <ArrowUpRight size={24} />
          </span>
        </div>
      </div>
      <section className="section container" id="about">
        <div className="section-heading-row">
          <SectionTitle
            label="THIS IS YOUR SPACE"
            title="You don’t have to figure it out alone."
          />
          <p className="section-aside">
            We&apos;re the GeeksforGeeks Campus Body at MIET. A student-led
            space where questions are welcome, ideas get built, and growth is a
            team sport.
          </p>
        </div>
        <Reveal className="feature-grid">
          {[
            {
              n: "01",
              icon: Code2,
              title: "Find your coding rhythm.",
              text: "Make DSA a habit, take on new problems and turn small, consistent efforts into real progress.",
              link: "/resources?track=dsa",
              cta: "Start practicing",
              cls: "feature-practice",
            },
            {
              n: "02",
              icon: Layers3,
              title: "Build beyond the classroom.",
              text: "Explore development, put your skills to work and turn “what if” into something people can use.",
              link: "/resources?track=development",
              cta: "Explore development",
              cls: "feature-build",
            },
            {
              n: "03",
              icon: Users2,
              title: "Find people who get it.",
              text: "Learn alongside curious minds. Share the stuck moments, celebrate the breakthroughs and grow together.",
              link: "/team",
              cta: "Meet your community",
              cls: "feature-community",
            },
          ].map((f) => (
            <Link className={`feature-card ${f.cls}`} href={f.link} key={f.n}>
              <div className="feature-card-top">
                <span>{f.n} /</span>
                <f.icon size={28} strokeWidth={1.4} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <span className="card-link">
                {f.cta}
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </Reveal>
      </section>
      <section className="section section-rule">
        <div className="container">
          <div className="section-heading-row">
            <SectionTitle
              label="MOMENTS THAT MADE US"
              title="We don’t just talk code. We build."
            />
            <Link className="button secondary small" href="/events">
              All events <ArrowUpRight size={16} />
            </Link>
          </div>
          <Reveal>
            <EventCard />
          </Reveal>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading-row">
          <SectionTitle
            label="A LITTLE HEALTHY COMPETITION"
            title="Your progress deserves a place."
          />
          <p className="section-aside">
            Connect your GFG profile, follow your practice and see how our
            campus grows together.
          </p>
        </div>
        <Reveal className="practice-grid">
          <div className="practice-main">
            <div className="square-icon">
              <Trophy size={25} />
            </div>
            <span className="eyebrow">THE CAMPUS LEADERBOARD</span>
            <h3>
              Show up.
              <br />
              Solve. <span>Climb.</span>
            </h3>
            <p>
              A shared space for verified MIET members and their GFG practice.
              Your effort, made visible.
            </p>
            <Link className="button" href="/leaderboard">
              Explore the leaderboard <ArrowUpRight size={17} />
            </Link>
            <div className="podium-art" aria-hidden="true">
              <div>
                <span>02</span>
              </div>
              <div>
                <Trophy size={30} />
                <span>01</span>
              </div>
              <div>
                <span>03</span>
              </div>
            </div>
          </div>
          <div className="practice-side">
            <Terminal size={25} />
            <h3>
              Less waiting.
              <br />
              More problem solving.
            </h3>
            <p>
              One good problem can change how you think. Head over to GFG and
              find your next challenge.
            </p>
            <a
              className="text-link"
              href="https://www.geeksforgeeks.org/explore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Practice on GeeksforGeeks <ArrowUpRight size={16} />
            </a>
            <div className="terminal-note">
              <span>$</span> keep_learning --every-day
              <span className="cursor" />
            </div>
          </div>
        </Reveal>
      </section>
      <section className="section section-rule">
        <div className="container resource-preview">
          <div>
            <SectionTitle
              label="GOOD RESOURCES. ZERO PAYWALLS."
              title="A head start, on us."
              description="Curated paths for DSA, development and everything you’re curious about. Free to explore. Yours to build on."
            />
            <Link className="text-link" href="/resources">
              Find your next resource <ArrowRight size={18} />
            </Link>
          </div>
          <div className="resource-tiles">
            <Link href="/resources?track=dsa">
              <Code2 />
              <span>
                <strong>Data structures & algorithms</strong>
                <small>Build the fundamentals. Practice with purpose.</small>
              </span>
              <ArrowUpRight size={20} />
            </Link>
            <Link href="/resources?track=development">
              <BookOpen />
              <span>
                <strong>Development & projects</strong>
                <small>From first principles to your next project.</small>
              </span>
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>
      <section className="container final-cta">
        <span className="eyebrow">THERE’S A PLACE FOR YOU HERE</span>
        <h2>
          The next chapter?
          <br />
          <span>Let’s build it together.</span>
        </h2>
        <p>Bring your curiosity. We&apos;ll bring the community.</p>
        <Link className="button light" href="/join">
          Join with MIET email <ArrowUpRight size={18} />
        </Link>
        <span className="cta-decoration" aria-hidden="true">
          {"{ }"}
        </span>
      </section>
    </main>
  );
}
