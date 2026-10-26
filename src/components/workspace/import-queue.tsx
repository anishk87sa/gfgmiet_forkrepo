import Link from "next/link";
import type { ImportPreview } from "@/lib/gfg/imports";
export function ImportQueue({ items }: { items: ImportPreview[] }) {
  return (
    <section className="content-panel">
      <h2>Student profile imports</h2>
      <p>
        Review the submitted data against the student’s GFG account. Approval
        requires current profile-control and matching-email checks.
      </p>
      {items.length ? (
        items.map((x) => (
          <div className="import-queue-row" key={x.id}>
            <div>
              <strong>@{x.username}</strong>
              <p>
                {x.score} coding score · {x.solved} solved
              </p>
            </div>
            <Link
              className="button secondary small"
              href={`/admin/imports/${x.id}`}
            >
              Review snapshot
            </Link>
          </div>
        ))
      ) : (
        <p>No pending imports.</p>
      )}
    </section>
  );
}
