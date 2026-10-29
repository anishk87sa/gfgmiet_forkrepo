import { TeamRow } from "@/components/team-row";
import { SectionTitle } from "@/components/section-title";
export const metadata = { title: "Our team" };
export default function Page() {
  return (
    <main id="main" className="page-main team-page">
      <div className="container">
        <SectionTitle
          as="h1"
          label="THE PEOPLE BEHIND THE POSSIBILITY"
          title="Built by students. For students."
          description="Different strengths. A shared curiosity. Meet the community making space for the next generation of builders."
        />
        <div id="core-team">
          <TeamRow kind="core" />
        </div>
        <div id="volunteers">
          <TeamRow kind="volunteers" />
        </div>
      </div>
    </main>
  );
}
