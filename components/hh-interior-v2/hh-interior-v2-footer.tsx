"use client";

import {
  HhInteriorV2MailIcon,
  HhInteriorV2MapPinIcon,
} from "@/components/who-we-are-v2-icons";
import {
  hhEmail,
  independenceParagraph,
  orgFullName,
  tagline,
  taxLine,
} from "@/lib/facts";
import Link from "next/link";
import { useEffect, useState } from "react";

const exploreFooter = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/get-involved#calendar", label: "Community Calendar" },
  { href: "/photo-gallery", label: "Photo Gallery" },
] as const;

export function HhInteriorV2Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="hh-interior-v2-footer">
      <div className="hh-interior-v2-wrap">
        <div className="hh-interior-v2-footer-grid">
          <div className="hh-interior-v2-footer-logo">
            <Link href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/helping-hands-interior-logo.png"
                alt=""
                width={470}
                height={195}
                decoding="async"
              />
            </Link>
          </div>
          <div>
            <p>{independenceParagraph}</p>
            <p className="hh-interior-v2-footer-tax">{taxLine}</p>
          </div>
          <div>
            <h2>Explore Helping Hands</h2>
            <ul className="hh-interior-v2-footer-links">
              {exploreFooter.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Connect With Helping Hands</h2>
            <p className="hh-interior-v2-footer-connect-row">
              <HhInteriorV2MailIcon />
              <a href={`mailto:${hhEmail}`}>{hhEmail}</a>
            </p>
            <div className="hh-interior-v2-footer-meeting">
              <p className="hh-interior-v2-footer-meeting-label">Monthly Meeting</p>
              <p className="hh-interior-v2-footer-connect-row">
                <HhInteriorV2MapPinIcon />
                <span>
                  First Monday of Every Month | 10:30 a.m.
                  <br />
                  Denver United Methodist Church Chapel
                  <br />
                  3910 N. Hwy 16 Business, Denver, NC 28037
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="hh-interior-v2-footer-bar">
          <span>
            © {year} {orgFullName}
          </span>
          <span className="hh-interior-v2-footer-tagline">{tagline}</span>
        </div>
      </div>
    </footer>
  );
}