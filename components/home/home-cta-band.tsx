import { donateFormUrl } from "@/lib/facts";
import { Heart, Mail, Users } from "lucide-react";
import Link from "next/link";

export function HomeCtaBand() {
  return (
    <section aria-labelledby="home-cta-heading" className="home-cta-band">
      <div className="home-cta-waves-top" aria-hidden="true">
        <svg viewBox="0 0 1200 48" preserveAspectRatio="none" className="home-cta-wave-svg home-cta-wave-light">
          <path fill="currentColor" d="M0,24 C200,48 400,8 600,28 C800,44 1000,12 1200,32 L1200,48 L0,48 Z" />
        </svg>
        <svg viewBox="0 0 1200 48" preserveAspectRatio="none" className="home-cta-wave-svg home-cta-wave-dark">
          <path fill="currentColor" d="M0,32 C220,12 440,40 660,22 C880,6 1100,36 1200,20 L1200,48 L0,48 Z" />
        </svg>
      </div>
      <p className="home-cta-top-line" aria-hidden="true" />
      <div className="home-cta-inner">
        <div className="home-cta-grid">
          <div className="home-cta-copy">
            <h2 id="home-cta-heading" className="home-cta-title">
              Together, We Can{" "}
              <span className="font-script home-cta-script">Make a Difference</span>
            </h2>
            <p className="home-cta-text">
              Whether you volunteer, donate, or need help finding resources, you are part of
              what makes Lincoln County stronger.
            </p>
          </div>
          <div className="home-cta-divider" aria-hidden="true" />
          <div className="home-cta-actions">
            <Link href="/volunteer" className="home-cta-btn home-cta-btn-teal">
              <Users aria-hidden="true" />
              Volunteer
            </Link>
            <Link href={donateFormUrl} className="home-cta-btn home-cta-btn-light">
              <Heart aria-hidden="true" />
              Donate
            </Link>
            <Link href="/contact" className="home-cta-btn home-cta-btn-light">
              <Mail aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}