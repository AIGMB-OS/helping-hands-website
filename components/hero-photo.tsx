import {
  introParagraphOne,
  orgFullName,
  tagline,
  taxLine,
} from "@/lib/facts";
import { Gift, HandHelping, Heart } from "lucide-react";
import Link from "next/link";

export function HomeHero() {
  return (
    <section id="hero" aria-labelledby="hero-heading">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero.jpg"
        alt="Volunteers handing over a box of donated food"
        className="media"
        fetchPriority="high"
        decoding="async"
      />
      <div className="wrap section">
        <div className="mission-grid">
          <div>
            <p className="eyebrow">{tagline}</p>
            <h1 id="hero-heading" className="display mt-2">
              {orgFullName}
            </h1>
            <p className="mt-2 text-sm font-semibold text-pine">{taxLine}</p>
          </div>
          <div>
            <p className="mission-copy">{introParagraphOne}</p>
            <div className="btn-row">
              <Link href="/who-we-are" className="btn btn-secondary">
                Who We Are
              </Link>
              <Link href="/get-help" className="btn btn-primary">
                <HandHelping aria-hidden="true" />
                Need Help?
              </Link>
              <Link href="/get-involved" className="btn btn-secondary">
                <Heart aria-hidden="true" />
                Get Involved
              </Link>
              <Link href="/donate" className="btn btn-dark">
                <Gift aria-hidden="true" />
                Donate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}