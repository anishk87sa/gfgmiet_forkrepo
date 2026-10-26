import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { roadmaps } from "@/content/roadmaps";
import { SectionTitle } from "@/components/section-title";
export const metadata = { title: "Learning roadmaps" };
export default function Page() {
  return (
    <main id="main" className="container page-main">
      <SectionTitle as="h1"
        label="FROM CURIOUS TO CAPABLE"
        title="Choose a path. Make it yours."
        description="Four practical roadmaps. Clear steps, free resources and something real to build along the way."
      />
      <div className="roadmap-grid">
        {roadmaps.map((r, i) => (
          <Link
            className="roadmap-card"
            href={`/roadmaps/${r.slug}`}
            key={r.slug}
          >
            <span className="roadmap-index">
              0{i + 1}
              <ArrowUpRight />
            </span>
            <span className="eyebrow">
              {r.track} · {r.level}
            </span>
            <h2>{r.title}</h2>
            <p>{r.summary}</p>
            <span className="label-line">
              {r.milestones.length} milestones · self-paced
            </span>
            <small>
              Before you start:{" "}
              {r.prerequisites.join(", ") || "A little curiosity"}
            </small>
            <span className="text-link">
              Explore the roadmap <ArrowUpRight size={18} />
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
