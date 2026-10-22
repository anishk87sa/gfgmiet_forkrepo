import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { authReady } from "@/lib/config";
export const dynamic = "force-dynamic";
export const metadata = { title: "Join the community" };
export default function Page() {
  const ready = authReady();
  return (
    <main id="main" className="container page-main">
      <div className="auth-card">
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
        {ready ? (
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
