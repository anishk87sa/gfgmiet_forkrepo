import { SectionTitle } from "@/components/section-title";
import { EventCard } from "@/components/event-card";
export const metadata = { title: "Events" };
export default function Page() {
  return (
    <main id="main" className="container page-main events-page">
      <SectionTitle
        as="h1"
        label="THE COMMUNITY, IN ACTION"
        title="Ideas become experiences."
        description="Hackathons, learning and the moments that bring us together. Explore what we’ve built so far."
      />
      <EventCard />
      <div className="quiet-note">
        <span className="status-dot" /> New events will appear here when their
        details are confirmed.
      </div>
    </main>
  );
}
