import { tagline } from "@/lib/facts";
import { Heart, Users } from "lucide-react";
import Link from "next/link";

function HomeLogoLockup() {
  return (
    <div className="home-logo-lockup">
      <div className="home-logo-row">
        {/* Supplied graphic: teal heart-and-hands mark (not redrawn) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/helping-hands-heart-mark.png"
          alt=""
          width={146}
          height={162}
          className="home-logo-mark"
          decoding="async"
          fetchPriority="high"
        />
        <div className="home-logo-type">
          <p className="home-logo-heading">
            <span>HELPING</span>
            <span>HANDS</span>
          </p>
          <p className="home-logo-subhead">COMMUNITY SERVICE GROUP</p>
        </div>
      </div>
      <p className="home-hero-tagline-banner">{tagline}</p>
    </div>
  );
}

export function HomeHero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="home-hero-shell">
      <div className="home-hero-edge home-hero-edge-left" aria-hidden="true" />
      <div className="home-hero-edge home-hero-edge-right" aria-hidden="true" />
      <div className="home-hero-main">
        <div className="home-hero-grid">
          <div className="home-hero-brand">
            <HomeLogoLockup />
            <p className="home-hero-tax">
              <span className="home-hero-tax-line" aria-hidden="true" />
              Tax ID: 39-4766413
              <span className="home-hero-tax-line" aria-hidden="true" />
            </p>
            <div className="home-hero-cta-row">
              <Link href="/get-involved" className="home-btn home-btn-navy">
                <Users aria-hidden="true" />
                Get Involved
              </Link>
              <Link href="/get-help" className="home-btn home-btn-outline">
                <Heart aria-hidden="true" />
                Need Help?
              </Link>
            </div>
          </div>
          <div className="home-hero-copy">
            <h1 id="hero-heading" className="home-hero-title-block">
              <span className="home-hero-title-line">We Bring Lincoln County</span>
              <span className="font-script home-hero-together">Together</span>
            </h1>
            <p className="home-hero-sub">
              Connecting people, resources and opportunities to meet the needs of{" "}
              <span className="home-text-teal">our</span> neighbors.
            </p>
          </div>
        </div>
      </div>
      <div className="home-hero-waves" aria-hidden="true">
        <svg viewBox="0 0 1200 88" preserveAspectRatio="none" className="home-wave-svg home-wave-light">
          <path
            fill="currentColor"
            d="M0,44 C180,76 360,12 540,38 C720,58 900,22 1080,48 L1200,52 L1200,88 L0,88 Z"
          />
        </svg>
        <svg viewBox="0 0 1200 88" preserveAspectRatio="none" className="home-wave-svg home-wave-dark">
          <path
            fill="currentColor"
            d="M0,58 C200,28 400,68 600,42 C800,18 1000,54 1200,32 L1200,88 L0,88 Z"
          />
        </svg>
      </div>
    </section>
  );
}