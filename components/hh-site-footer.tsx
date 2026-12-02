import {
  donateFormUrl,
  hhEmail,
  orgFullName,
  tagline,
  taxLine,
} from "@/lib/facts";
import Link from "next/link";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/get-help", label: "Need Help?" },
  { href: "/contact", label: "Contact Us" },
  { href: "/donate", label: "Donate" },
  { href: "/programs", label: "Programs" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/events", label: "Events" },
  { href: "/get-involved#calendar", label: "Calendar" },
  { href: "/photo-gallery", label: "Photo Gallery" },
  { href: "/partners", label: "Partners" },
] as const;

export function HhSiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="hh-site-footer">
      <div className="hh-site-container">
        <div className="hh-site-footer-grid">
          <div className="hh-site-footer-brand">
            <Link href="/" className="hh-site-footer-logo-link">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="hh-site-footer-logo"
                src="/images/helping-hands-large-logo.png"
                alt=""
                width={520}
                height={180}
                decoding="async"
              />
            </Link>
            <h2 className="hh-sr-only">{orgFullName}</h2>
            <p className="hh-footer-org-name">{orgFullName}</p>
            <p>{tagline}</p>
            <p>{taxLine}</p>
          </div>

          <div>
            <h2 className="hh-footer-col-title">Explore</h2>
            <ul className="hh-site-footer-links">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="hh-footer-col-title">Contact</h2>
            <p>
              <a href={`mailto:${hhEmail}`}>{hhEmail}</a>
            </p>
            <div className="hh-site-footer-meeting">
              <h3 className="hh-footer-meeting-title">Come Join Us!</h3>
              <p>First Monday of every month at 10:30 a.m.</p>
              <p>Denver United Methodist Church Chapel</p>
              <p>3910 N. Hwy 16 Business, Denver, NC 28037</p>
              <p className="hh-footer-meeting-note">
                Denver United Methodist Church is the monthly meeting location only.
                Ministry and church office information is on{" "}
                <Link href="/contact">Contact Us</Link>.
              </p>
            </div>
            <p className="hh-footer-donate">
              <a href={donateFormUrl}>Give / Donate</a>
            </p>
          </div>
        </div>
        <p className="hh-site-footer-copy">
          © {year} {orgFullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}