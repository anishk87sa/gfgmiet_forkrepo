import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { requireMember } from "@/lib/auth/member";
import { serverClient } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export const metadata = { title: "Your dashboard" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    offset?: string;
    q?: string;
    error?: string;
    saved?: string;
  }>;
}) {
  const member = await requireMember(),
    client = (await serverClient())!;
  const params = await searchParams;
  const offset = Math.max(
      0,
      Math.min(20000, Math.floor(Number(params.offset) || 0)),
    ),
    query = (params.q || "").slice(0, 100);
  const [linkResult, statsResult, problemsResult] = await Promise.all([
    client
      .from("gfg_links")
      .select("username,status,control_verified,email_verified")
      .eq("member_id", member.id)
      .maybeSingle(),
    client
      .from("gfg_stats")
      .select("score,solved,difficulty,fetched_at,status,last_error")
      .eq("member_id", member.id)
      .maybeSingle(),
    client.rpc("get_solved_page", {
      owner_id: member.id,
      page_offset: offset,
      search_query: query,
    }),
  ]);
  const link = linkResult.data,
    stats = statsResult.data,
    problems = problemsResult.data as
      { title: string; slug: string; difficulty: string }[] | null;
  return (
    <main id="main" className="container page-main">
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR CODING CORNER</span>
          <h1>Hello, {member.display_name.split(" ")[0]}.</h1>
          <p>MIET email verified. A little progress, every day.</p>
        </div>
        <Link className="button secondary small" href="/settings">
          Your settings <ArrowUpRight size={16} />
        </Link>
      </div>
      {params.error && (
        <div className="notice" role="alert">
          {params.error.slice(0, 180)}
        </div>
      )}
      {params.saved && (
        <div className="notice" role="status">
          Your profile sync completed.
        </div>
      )}
      {linkResult.error || statsResult.error ? (
        <div className="notice">
          Your practice data is temporarily unavailable. Please try again.
        </div>
      ) : !link ? (
        <div className="empty-state">
          <Code2 size={35} />
          <h2>Let’s connect the dots.</h2>
          <p>
            Link your GFG profile to follow your practice here. Profile
            ownership and matching college email are reviewed separately.
          </p>
          <Link className="button" href="/settings">
            Link your GFG profile <ArrowUpRight size={16} />
          </Link>
        </div>
      ) : (
        <>
          <section className="content-panel">
            <div className="page-heading" style={{ marginBottom: 0 }}>
              <div>
                <span className="eyebrow">YOUR GFG CONNECTION</span>
                <h2 style={{ marginTop: 15 }}>@{link.username}</h2>
                <p>
                  {link.status === "approved"
                    ? "Profile control and matching college email verified."
                    : "Awaiting organizer verification of profile control and matching college email."}
                </p>
              </div>
              <a
                className="button secondary small"
                href={`https://www.geeksforgeeks.org/profile/${link.username}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open GFG profile <ArrowUpRight size={16} />
              </a>
            </div>
          </section>
          {link.status === "approved" && (
            <form
              action="/api/gfg/refresh"
              method="post"
              style={{ marginBlock: 25 }}
            >
              <button className="button">
                {stats ? "Refresh practice data" : "Sync practice data"}{" "}
                <ArrowUpRight size={16} />
              </button>
              <small
                className="muted"
                style={{ display: "block", marginTop: 10 }}
              >
                Refreshes are available once every 30 minutes.
              </small>
            </form>
          )}
          {stats ? (
            <>
              <div className="stat-grid">
                <div className="stat-card">
                  <small>Problems solved</small>
                  <strong>{stats.solved.toLocaleString("en-IN")}</strong>
                </div>
                <div className="stat-card">
                  <small>GFG coding score</small>
                  <strong>{stats.score.toLocaleString("en-IN")}</strong>
                </div>
                <div className="stat-card">
                  <small>Last synced · IST</small>
                  <strong style={{ fontSize: 22 }}>
                    {new Date(stats.fetched_at).toLocaleDateString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}
                  </strong>
                  <small>
                    {new Date(stats.fetched_at).toLocaleTimeString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}
                  </small>
                </div>
              </div>
              {stats.status === "stale" && (
                <div className="notice">
                  {stats.last_error || "GFG sync is unavailable."} Your last
                  saved statistics are shown.
                </div>
              )}
              <section className="content-panel">
                <h2>A practice breakdown</h2>
                <div className="difficulty-row">
                  {Object.entries(
                    stats.difficulty as Record<string, number>,
                  ).map(([level, n]) => (
                    <div key={level}>
                      <span>{level}</span>
                      <strong>{n}</strong>
                    </div>
                  ))}
                </div>
              </section>
              <section className="section" style={{ paddingBlock: 35 }}>
                <div className="resource-toolbar">
                  <h2 style={{ fontSize: 30, marginBottom: 0 }}>
                    Your solved problems
                  </h2>
                  <form className="search-field">
                    <label className="sr-only" htmlFor="q">
                      Search solved problems
                    </label>
                    <input
                      id="q"
                      name="q"
                      defaultValue={query}
                      maxLength={100}
                      placeholder="Find a solved problem…"
                    />
                    <button>Search</button>
                  </form>
                </div>
                {problemsResult.error ? (
                  <div className="notice">
                    The problem list is temporarily unavailable.
                  </div>
                ) : problems?.length ? (
                  <>
                    <div className="table-wrap">
                      <table>
                        <caption className="sr-only">
                          Your GFG solved problems
                        </caption>
                        <thead>
                          <tr>
                            <th>PROBLEM</th>
                            <th>DIFFICULTY</th>
                            <th>OPEN ON GFG</th>
                          </tr>
                        </thead>
                        <tbody>
                          {problems.map((p) => (
                            <tr key={p.slug}>
                              <td>{p.title}</td>
                              <td>{p.difficulty}</td>
                              <td>
                                <a
                                  href={`https://www.geeksforgeeks.org/problems/${p.slug}/1`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Open ${p.title} on GFG`}
                                >
                                  <ArrowUpRight size={17} />
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="hero-actions" style={{ marginTop: 22 }}>
                      {offset > 0 && (
                        <Link
                          className="button secondary small"
                          href={`/dashboard?offset=${Math.max(0, offset - 50)}&q=${encodeURIComponent(query)}`}
                        >
                          Previous
                        </Link>
                      )}
                      {problems.length === 50 && (
                        <Link
                          className="button secondary small"
                          href={`/dashboard?offset=${offset + 50}&q=${encodeURIComponent(query)}`}
                        >
                          Next 50
                        </Link>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="quiet-note">
                    {query
                      ? "No solved problems match that search."
                      : "No solved problems in the saved snapshot yet."}
                  </div>
                )}
              </section>
            </>
          ) : (
            <div className="quiet-note">
              {link.status === "approved"
                ? "Your account is verified. Sync your GFG profile to bring your progress here."
                : "Your statistics will be available after verification. You can keep practicing on GFG."}
            </div>
          )}
        </>
      )}
      <section className="content-panel">
        <h2>Ready for your next problem?</h2>
        <p>
          Keep the momentum going. Practice and submissions happen on your GFG
          account.
        </p>
        <a
          className="button secondary"
          href="https://www.geeksforgeeks.org/explore"
          target="_blank"
          rel="noopener noreferrer"
        >
          Practice on GeeksforGeeks <ArrowUpRight size={16} />
        </a>
      </section>
      {member.is_admin && (
        <Link className="text-link" href="/admin">
          Organizer verification queue <ArrowUpRight size={16} />
        </Link>
      )}
    </main>
  );
}
