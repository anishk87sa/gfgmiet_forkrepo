import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function NotFound() {
  return (
    <main id="main" className="container page-main">
      <div className="empty-state">
        <span className="eyebrow" style={{ justifyContent: "center" }}>
          404 / AN UNWRITTEN CHAPTER
        </span>
        <h1 style={{ fontSize: 44, marginTop: 25 }}>Nothing here. Yet.</h1>
        <p>That page doesn’t exist. There’s plenty more to explore.</p>
        <Link className="button" href="/">
          Back to the community <ArrowUpRight size={16} />
        </Link>
      </div>
    </main>
  );
}
