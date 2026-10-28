import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Layers3,
  Users2,
  Trophy,
  BookOpen,
  GitBranch,
  GraduationCap,
  Compass,
} from "lucide-react";
import { Reveal } from "@/components/motion";
import { Hero } from "@/components/hero";
import { SectionTitle } from "@/components/section-title";
import { EventCard } from "@/components/event-card";
import { event } from "@/content/events";
import {MemberAction} from "@/components/account-actions";
const paths = [
  {
    slug: "dsa-foundations",
    title: "DSA foundations",
    note: "From the basics to better problem solving.",
    icon: Code2,
    level: "Start here",
  },
  {
    slug: "dsa-interview",
    title: "DSA interview patterns",
    note: "Turn familiar ideas into confident solutions.",
    icon: GitBranch,
    level: "Level up",
  },
  {
    slug: "web-foundations",
    title: "Web foundations",
    note: "Learn the web. Build something that works.",
    icon: Compass,
    level: "Start here",
  },
  {
    slug: "react-projects",
    title: "React projects",
    note: "Components, real projects and your next release.",
    icon: Layers3,
    level: "Build more",
  },
];
export default function Page() {
  return (
    <main id="main">
      <Hero />
      <section id="about" className="section container">
        <div className="section-heading-row">
          <SectionTitle
            label="BETTER TOGETHER"
            title="Find your rhythm. Find your people."
          />
          <p className="section-aside">
            A student-led community for asking questions, sharing the stuck
            moments, and building what comes next.
          </p>
        </div>
        <Reveal className="feature-grid">
          {[
            {
              icon: Code2,
              title: "Practice with purpose.",
              text: "Work through DSA one idea at a time. Connect your GFG practice and see where your effort is taking you.",
              href: "/roadmaps/dsa-foundations",
              action: "Find your starting point",
            },
            {
              icon: Layers3,
              title: "Build beyond the syllabus.",
              text: "Take an idea from your notebook to the web, with useful resources and projects that make the concepts stick.",
              href: "/courses?track=development",
              action: "Explore development",
            },
            {
              icon: Users2,
              title: "Grow with your campus.",
              text: "Meet curious people, learn from each other and make room for your next breakthrough.",
              href: "/team",
              action: "Meet the community",
            },
          ].map((c, i) => (
            <Link className="feature-card" key={c.title} href={c.href}>
              <div className="feature-card-top">
                <c.icon size={26} />
                <span>0{i + 1}</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="card-link">
                {c.action}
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
              label="A LITTLE DIRECTION GOES A LONG WAY"
              title="Pick a path. Make it yours."
            />
            <Link href="/roadmaps" className="text-link">
              All roadmaps <ArrowRight size={17} />
            </Link>
          </div>
          <Reveal className="home-roadmap-grid">
            {paths.map((p, i) => (
              <Link
                href={`/roadmaps/${p.slug}`}
                className="home-roadmap-card"
                key={p.slug}
              >
                <div>
                  <span className="square-icon">
                    <p.icon size={23} />
                  </span>
                  <span className="pill neutral">{p.level}</span>
                </div>
                <span className="micro-label">PATH0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.note}</p>
                <span className="card-link">
                  Explore the path <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading-row">
          <SectionTitle
            label="MOMENTS THAT MADE US"
            title="We turn ideas into things that work."
          />
          <Link className="text-link" href="/events">
            All events <ArrowRight size={18} />
          </Link>
        </div>
        <Reveal>
          <EventCard />
        </Reveal>
        <div className="event-impact">
          <div>
            <strong>{event.registrations}</strong>
            <span>Geeks2Code 2026 registrations</span>
          </div>
          <div>
            <strong>{event.teams}</strong>
            <span>Registered hackathon teams</span>
          </div>
          <p>
            One shared starting point.
            <br />A lot of different possibilities.
          </p>
        </div>
      </section>
      <section className="section section-rule">
        <div className="container practice-grid">
          <Reveal className="practice-main">
            <span className="square-icon">
              <Trophy size={24} />
            </span>
            <span className="micro-label">A LITTLE HEALTHY COMPETITION</span>
            <h2>
              Your effort deserves
              <br />a place.
            </h2>
            <p>
              Compare GFG coding scores and solved counts with verified,
              participating students from your campus.
            </p>
            <Link className="button secondary" href="/leaderboard">
              Explore the leaderboard <ArrowUpRight size={18} />
            </Link>
            <small className="quiet-note">
              Real participating profiles. Public visibility is your choice.
            </small>
          </Reveal>
          <Reveal className="practice-side">
            <span className="square-icon">
              <Code2 size={24} />
            </span>
            <span className="micro-label">ONE PROBLEM AT A TIME</span>
            <h2>
              Make your next
              <br />
              attempt count.
            </h2>
            <p>
              Some days it clicks. Some days it takes another try. Keep going,
              and take your practice back to GFG.
            </p>
            <a
              className="text-link"
              href="https://www.geeksforgeeks.org/explore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Practice on GeeksforGeeks <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading-row">
          <SectionTitle
            label="THE PEOPLE BEHIND THE POSSIBILITIES"
            title="Built by students. For students."
          />
          <Link href="/team" className="text-link">
            Meet our team <ArrowRight size={17} />
          </Link>
        </div>
        <div className="home-team-grid">
          {[
            {
              title: "Core team",
              href: "/team#core-team",
              text: "The people helping shape our next chapter.",
              icon: Compass,
            },
            {
              title: "Volunteers",
              href: "/team#volunteers",
              text: "The energy behind every little detail.",
              icon: Users2,
            },
          ].map((t) => (
            <Link className="home-team-card" href={t.href} key={t.title}>
              <t.icon size={34} />
              <div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <small>Member details coming soon</small>
              </div>
              <ArrowUpRight size={23} />
            </Link>
          ))}
        </div>
      </section>
      <section className="section section-rule">
        <div className="container home-learning-teaser">
          <div>
            <span className="square-icon">
              <GraduationCap size={28} />
            </span>
            <SectionTitle
              label="GOOD RESOURCES. ZERO PAYWALLS."
              title="A head start, on us."
              description="Free courses, clear learning paths and reliable resources. Less searching, more getting started."
            />
            <Link className="button" href="/courses">
              Explore free learning <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="home-learning-links">
            {[
              {
                href: "/courses",
                title: "Courses worth your time",
                text: "Learn from original, trusted providers.",
                icon: GraduationCap,
              },
              {
                href: "/roadmaps",
                title: "Your next step, made clearer",
                text: "Actionable paths for DSA and development.",
                icon: GitBranch,
              },
              {
                href: "/resources",
                title: "Keep something useful close",
                text: "Save the resources you want to return to.",
                icon: BookOpen,
              },
            ].map((r) => (
              <Link href={r.href} key={r.href}>
                <r.icon size={23} />
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="container final-cta">
        <span className="eyebrow">THERE’S A PLACE FOR YOU HERE</span>
        <h2>
          Your next chapter?
          <br />
          Let’s build it together.
        </h2>
        <p>Bring your curiosity. We’ll bring the community.</p>
        <MemberAction className="button" guestLabel="Join with MIET email"><ArrowUpRight size={18}/></MemberAction>
      </section>
    </main>
  );
}
