"use client";
import Link from "next/link";
export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main id="main" className="container page-main">
      <div className="empty-state">
        <h1 style={{ fontSize: 44 }}>A short pause.</h1>
        <p>
          This part of the website is temporarily unavailable. Your saved
          information has not been replaced with demo data.
        </p>
        <button className="button" onClick={reset}>
          Try again
        </button>
        <br />
        <Link className="text-link" href="/resources">
          Explore free resources
        </Link>
      </div>
    </main>
  );
}
