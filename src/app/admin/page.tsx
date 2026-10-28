import { listImports } from "@/lib/gfg/imports";
import { ImportQueue } from "@/components/workspace/import-queue";
import { getCorrections } from "@/lib/gfg/corrections";
import { CorrectionReview } from "@/components/workspace/correction-review";
import { WorkspaceShell } from "@/components/workspace/shell";
import { requireAdmin } from "@/lib/auth/member";
import { adminClient } from "@/lib/supabase/admin";
export const dynamic = "force-dynamic";
export const metadata = { title: "Verification queue" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const member = await requireAdmin();
  const { data: links, error } = await adminClient()
    .from("gfg_links")
    .select("member_id,username,requested_at")
    .eq("status", "pending")
    .order("requested_at")
    .limit(50);
  const params = await searchParams;
  let imports = null;
  try {
    imports = await listImports(member);
  } catch {}
  let corrections;
  try {
    corrections = await getCorrections(member);
  } catch {
    corrections = null;
  }
  return (
    <WorkspaceShell member={member} active="admin">
      <main id="main" className="container page-main workspace-settings">
        <div className="page-heading">
          <div>
            <span className="eyebrow">ORGANIZER WORKSPACE</span>
            <h1>Verification queue.</h1>
            <p>
              Verify profile control and matching college email with the member.
              Do not request passwords, codes or stored screenshots.
            </p>
          </div>
        </div>
        {params.error && (
          <div className="notice" role="alert">
            {params.error.slice(0, 180)}
          </div>
        )}
        {params.saved && <div className="notice">Review saved.</div>}
        {error ? (
          <div className="notice">The queue is temporarily unavailable.</div>
        ) : !links?.length ? (
          <div className="empty-state">
            <h2>All caught up.</h2>
            <p>No pending profile links.</p>
          </div>
        ) : (
          links.map((l) => (
            <article className="content-panel" key={l.member_id}>
              <h2>@{l.username}</h2>
              <p>
                Requested{" "}
                {new Date(l.requested_at).toLocaleString("en-IN", {
                  timeZone: "Asia/Kolkata",
                })}
              </p>
              <a
                className="text-link"
                href={`https://www.geeksforgeeks.org/profile/${l.username}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open public GFG profile ↗
              </a>
              <form action="/api/admin/verification" method="post">
                <input type="hidden" name="memberId" value={l.member_id} />
                <input type="hidden" name="username" value={l.username} />
                <input
                  type="hidden"
                  name="requestedAt"
                  value={l.requested_at}
                />
                <p>
                  <label className="checkbox-label">
                    <input name="control" type="checkbox" /> I verified that the
                    member controls this profile
                  </label>
                </p>
                <p>
                  <label className="checkbox-label">
                    <input name="email" type="checkbox" /> I verified the GFG
                    account uses their matching MIET email
                  </label>
                </p>
                <div className="form-row">
                  <input
                    aria-label="Verification method"
                    name="method"
                    required
                    minLength={10}
                    maxLength={500}
                    placeholder="Describe the verification method (no private credentials)"
                  />
                  <button className="button" name="decision" value="approved">
                    Approve
                  </button>
                  <button
                    className="button secondary"
                    name="decision"
                    value="rejected"
                  >
                    Reject
                  </button>
                </div>
              </form>
            </article>
          ))
        )}
        {imports && <ImportQueue items={imports} />}
        {corrections ? (
          <CorrectionReview items={corrections} />
        ) : (
          <p className="notice">
            Correction service is awaiting its database setup.
          </p>
        )}
      </main>
    </WorkspaceShell>
  );
}
