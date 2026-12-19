import { notFound } from "next/navigation";
import Link from "next/link";
import { roadmaps } from "@/content/roadmaps";
import { SectionTitle } from "@/components/section-title";
import {
  LearningProvider,
  LearningStatus,
} from "@/components/learning/provider";
import { RoadmapProgress } from "@/components/learning/roadmap-progress";
export function generateStaticParams() {
  return roadmaps.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: roadmaps.find((r) => r.slug === slug)?.title || "Roadmap not found",
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    r = roadmaps.find((r) => r.slug === slug);
  if (!r) notFound();
  return (
    <main id="main" className="container page-main roadmap-detail">
      <Link className="text-link" href="/roadmaps">
        ← All roadmaps
      </Link>
      <SectionTitle as="h1"
        label={`${r.track} / ${r.level}`}
        title={r.title}
        description={r.summary}
      />
      <p>
        Before you start:{" "}
        {r.prerequisites.join(", ") || "No prior experience required"}
      </p>
      <LearningProvider browserOnly>
        <LearningStatus />
        <RoadmapProgress roadmap={r} />
      </LearningProvider>
    </main>
  );
}
