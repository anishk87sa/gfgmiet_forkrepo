import { ImportPanel } from "@/components/workspace/import-panel";
import { getImportStatus } from "@/lib/gfg/imports";
import { WorkspaceShell } from "@/components/workspace/shell";
import { requireMember } from "@/lib/auth/member";
import { serverClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
export const dynamic = "force-dynamic";
export const metadata = { title: "Your settings" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const member = await requireMember("/settings");
  let link: {username:string;status:string;control_verified:boolean;email_verified:boolean}|null=null;
  let connectionUnavailable=false;
  if(!member.is_admin){
    try{
      const client=await serverClient();
      if(!client)throw new Error();
      const lookup=await client.from("gfg_links").select("username,status,control_verified,email_verified").eq("member_id",member.id).maybeSingle();
      if(lookup.error)throw new Error();
      link=lookup.data;
    }catch{connectionUnavailable=true;}
  }
  const params = await searchParams;
  let importStatus = null,
    importUnavailable = false;
  if(!member.is_admin && !connectionUnavailable){
    try { importStatus = await getImportStatus(member); }
    catch { importUnavailable = true; }
  }
  return (
    <WorkspaceShell member={member} active="settings">
      <main id="main" className="container page-main workspace-settings">
        <Link className="text-link muted" href="/dashboard">
          <ArrowLeft size={16} /> Your dashboard
        </Link>
        <div className="page-heading">
          <div>
            <span className="eyebrow" style={{ marginTop: 30 }}>
              YOUR COMMUNITY, YOUR CHOICE
            </span>
            <h1>Make yourself at home.</h1>
          </div>
          <form action="/auth/sign-out" method="post">
            <button className="button secondary small">Sign out</button>
          </form>
        </div>
        {params.saved && (
          <div className="notice" role="status">
            Your changes have been saved.
          </div>
        )}
        {params.error && (
          <div className="notice" role="alert">
            {params.error.slice(0, 180)}
          </div>
        )}
        <section className="content-panel">
          <h2>{member.is_admin?"Private account profile":"Profile and public visibility"}</h2>
          <p>
            {member.is_admin?"This private organizer account is separate from student GFG profiles and public ranking.":"Your college email stays private. Your name and verified GFG statistics appear publicly only when you choose."}
          </p>
          <form action="/api/member/settings" method="post">
            <label htmlFor="displayName">Display name</label>
            <div className="form-row">
              <input
                id="displayName"
                name="displayName"
                required
                minLength={1}
                maxLength={80}
                defaultValue={member.display_name}
              />
            </div>
            {!member.is_admin && <label className="checkbox-label">
              <input
                name="visible"
                type="checkbox"
                defaultChecked={member.public_visible}
              />{" "}
              Include my verified profile on the public leaderboard
            </label>}
            <div style={{ marginTop: 25 }}>
              <button className="button">
                Save settings <ArrowUpRight size={16} />
              </button>
            </div>
          </form>
        </section>
        {!member.is_admin && <section className="content-panel" id="gfg-connection">
          <ShieldCheck color="var(--green)" />
          <h2 style={{ marginTop: 20 }}>Your GFG connection</h2>
          {connectionUnavailable ? <div className="notice" role="status"><strong>Connection unavailable</strong><p>Your saved verification has not been reset. Reload to check your connection.</p><Link className="text-link" href="/settings">Retry connection check</Link></div> : <>
          {link && (
            <p>
              <strong>@{link.username}</strong> ·{" "}
              {link.status === "approved" && link.control_verified && link.email_verified
                ? "Verified connection"
                : link.status === "rejected"
                  ? "Review not approved"
                  : "Awaiting organizer review"}
            </p>
          )}
          <p>
            Use the GFG account you made with your college email. Organizers
            verify profile control and the matching email separately. Never
            share passwords, cookies or one-time codes.
          </p>
          <details className="connection-change" open={!link||link.status==="rejected"}>
          <summary>{link?"Change GFG link or review request":"Connect your GFG profile"}</summary>
          <form action="/api/gfg/link" method="post">
            <label htmlFor="username">GFG username or profile URL</label>
            <div className="form-row">
              <input
                id="username"
                name="username"
                required
                maxLength={150}
                placeholder="Your GFG username"
                defaultValue={link?.username || ""}
              />
              <button className="button">
                {link?.status==="rejected"?"Request new review":link ? "Request link change" : "Request verification"}{" "}
                <ArrowUpRight size={16} />
              </button>
            </div>
            <small className="muted">
              Changing the link resets verification and removes previous
              practice data from this website. Requests are limited to one per
              30 minutes.
            </small>
          </form>
          </details>
          {link && (
            <div className="verification-status">
              <span>{link.control_verified ? "✓" : "○"} Profile control</span>
              <span>
                {link.email_verified ? "✓" : "○"} Matching GFG college email
              </span>
            </div>
          )}
          </>}
        </section>}
        {!member.is_admin && (
          <ImportPanel
            username={link?.username || "your_gfg_handle"}
            verified={
              !!(
                link?.status === "approved" &&
                link.control_verified &&
                link.email_verified
              )
            }
            status={importStatus}
            unavailable={importUnavailable||connectionUnavailable}
          />
        )}
        <section className="content-panel">
          <h2>Delete website membership</h2>
          <p>
            This removes your website profile, GFG link and stored practice
            records. Your college Google and GFG accounts remain yours.
          </p>
          <form action="/api/member/delete" method="post">
            <label className="checkbox-label">
              <input type="checkbox" name="confirm" required /> I understand
              that deleting my website membership removes its saved data.
            </label>
            <div style={{ marginTop: 25 }}>
              <button className="button secondary">
                Delete website membership
              </button>
            </div>
          </form>
        </section>
      </main>
    </WorkspaceShell>
  );
}
