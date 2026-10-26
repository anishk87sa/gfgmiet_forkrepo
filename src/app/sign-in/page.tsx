import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import { safeReturnPath } from "@/lib/auth/domain";
import { authReady } from "@/lib/config";
export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  return (
    <main id="main" className="container page-main">
      <div className="auth-card">
        <Terminal size={30} color="var(--green)" />
        <h1>Welcome back, builder.</h1>
        <p>
          Your practice, your progress and your community. Continue with your
          verified @miet.ac.in Google account.
        </p>
        {error && (
          <div className="notice" role="status">
            {error === "setup"
              ? "College Google sign-in is still being configured."
              : "Sign-in was not completed. Please retry with your MIET Google account."}
          </div>
        )}
        {authReady() ? (
          <a className="button" href={`/auth/sign-in?next=${encodeURIComponent(safeReturnPath(next || null))}`}>
            Continue with college Google <ArrowUpRight size={17} />
          </a>
        ) : (
          <div className="notice">
            College Google sign-in is being configured. You can explore the
            public website in the meantime.
          </div>
        )}
        <small>
          Forgot your Google password? Use your college Google account’s
          recovery process.
        </small>
        <Link className="text-link" href="/join" style={{ marginTop: 25 }}>
          New here? Meet your community <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}
