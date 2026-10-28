import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/member";
import { getImport } from "@/lib/gfg/imports";
import { WorkspaceShell } from "@/components/workspace/shell";
export const dynamic = "force-dynamic";
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ offset?: string }>;
}) {
  const member = await requireAdmin(),
    { id } = await params;
  if (!/^[a-f0-9-]{36}$/.test(id)) notFound();
  const p = await searchParams,
    offset = Math.max(0, Math.min(20000, Math.floor(Number(p.offset) || 0))),
    item = await getImport(member, id, offset);
  if (!item) notFound();
  return (
    <WorkspaceShell member={member} active="admin">
      <main id="main" className="workspace-main">
        <Link className="text-link" href="/admin">
          ← Organizer queue
        </Link>
        <div className="page-heading">
          <div>
            <span className="eyebrow">PRIVATE IMPORT REVIEW</span>
            <h1>@{item.username}</h1>
            <p>
              {item.score} GFG coding score · {item.solved} solved problems
            </p>
          </div>
          <a
            className="button secondary"
            target="_blank"
            rel="noopener noreferrer"
            href={`https://www.geeksforgeeks.org/profile/${item.username}`}
          >
            Open source GFG profile
          </a>
        </div>
        <div className="notice">
          {item.oldScore === null
            ? "This is the first saved snapshot."
            : `Saved totals: ${item.oldScore} score · ${item.oldSolved} solved. Review any decrease explicitly.`}{" "}
          Any new sync or relink invalidates approval.
        </div>
        <div className="table-wrap">
          <table>
            <caption className="sr-only">
              Submitted complete solved-list review
            </caption>
            <thead>
              <tr>
                <th>Problem</th>
                <th>Difficulty</th>
              </tr>
            </thead>
            <tbody>
              {item.problems?.map((p) => (
                <tr key={p.slug}>
                  <td>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={`https://www.geeksforgeeks.org/problems/${p.slug}/1`}
                    >
                      {p.title}
                    </a>
                  </td>
                  <td>{p.difficulty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="workspace-pagination">
          <span>
            Showing {offset + 1}–{offset + (item.problems?.length || 0)} of{" "}
            {item.solved}
          </span>
          <div>
            {offset > 0 && (
              <Link href={`?offset=${Math.max(0, offset - 50)}`}>Previous</Link>
            )}
            {offset + 50 < item.solved && (
              <Link href={`?offset=${offset + 50}`}>Next50</Link>
            )}
          </div>
        </div>
        <form
          className="content-panel"
          action="/api/admin/gfg-import"
          method="post"
        >
          <input type="hidden" name="importId" value={item.id} />
          <label htmlFor="review-reason">Review method and reason</label>
          <textarea
            id="review-reason"
            name="reason"
            required
            minLength={10}
            maxLength={500}
          />
          <label className="checkbox-label">
            <input type="checkbox" name="confirm" />I checked source totals and
            the complete submitted list; current profile-control and
            matching-email checks are valid.
          </label>
          <div className="form-row">
            <button name="decision" value="approved" className="button">
              Approve verified import
            </button>
            <button
              name="decision"
              value="rejected"
              className="button secondary"
            >
              Reject import
            </button>
          </div>
        </form>
      </main>
    </WorkspaceShell>
  );
}
