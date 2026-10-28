import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { authReady } from "@/lib/config";
import { getMember } from "@/lib/auth/member";
import { redirect } from "next/navigation";
export const dynamic = "force-dynamic";
export const metadata = { title: "Join the community" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const params = await searchParams;
  const ready = authReady();
  let member = null, unavailable = false;
  try { member = await getMember(); } catch { unavailable = true; }
  if (member) redirect("/dashboard");
  return (
    <main id="main" className="container page-main">
      <div className="auth-card">
        {params.saved && (
          <div className="notice" role="status">
            Your website membership has been removed.
          </div>
        )}
        {params.error && (
          <div className="notice" role="alert">
            {params.error.slice(0, 180)} Contact gfg.campus.body.miet@gmail.com if account
            cleanup needs help.
          </div>
        )}
        <ShieldCheck size={30} color="var(--green)" />
        <span className="eyebrow" style={{ marginTop: 25 }}>
          THE NEXT CHAPTER STARTS HERE
        </span>
        <h1>
          Your people.
          <br />
          Your next chapter.
        </h1>
        <p>
          Join the GeeksforGeeks Campus Body MIET community with your college
          Google account.
        </p>
        <p>
          Membership is exclusively for verified <strong>@miet.ac.in</strong>{" "}
          accounts. Everyone is welcome to explore our public events and
          resources.
        </p>
        {unavailable ? (
          <div className="notice" role="status">
            Your account could not be checked right now. Your saved connection is retained.
            <Link className="text-link" href="/join">Retry account check</Link>
          </div>
        ) : ready ? (
          <a className="button" href="/auth/sign-in">
            Continue with college Google <ArrowUpRight size={17} />
          </a>
        ) : (
          <div className="notice" role="status">
            Student sign-in is being connected to college Google. Public events
            and resources are ready to explore.
          </div>
        )}
        <small>
          We request only basic Google identity details. GFG linking is
          separate; we never ask for your GFG password.
        </small>
        <small>
          By joining, you acknowledge our{" "}
          <Link className="text-link" href="/privacy">
            privacy information
          </Link>
          . Public leaderboard visibility is your choice.
        </small>
        <Link className="text-link" href="/resources" style={{ marginTop: 25 }}>
          Explore free resources <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}
