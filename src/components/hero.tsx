import Link from "next/link";
import { ArrowUpRight, ArrowDown, ShieldCheck } from "lucide-react";
import { ProductPreview } from "./product-preview";
export function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="status-dot" /> GEEKSFORGEEKS CAMPUS BODY · MIET{" "}
          <span>2026</span>
        </div>
        <h1>
          Your campus.
          <br />
          Your coding <span>community.</span>
        </h1>
        <p>
          Practice DSA. Build real projects. Find the people who make you
          better. Your next chapter starts right here.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/join">
            Join with MIET email <ArrowUpRight size={18} />
          </Link>
          <a className="text-link" href="#about">
            Explore the community <ArrowDown size={16} />
          </a>
        </div>
        <div className="hero-proof">
          <ShieldCheck size={15} />
          <span>For MIET students. Free to learn. Built to grow.</span>
        </div>
      </div>
      <ProductPreview />
    </section>
  );
}
