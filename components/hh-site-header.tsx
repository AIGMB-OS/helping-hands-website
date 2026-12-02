"use client";

import { donateFormUrl } from "@/lib/facts";
import Link from "next/link";
import { usePathname } from "next/navigation";

const siteNav = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/get-help", label: "Need Help?" },
  { href: "/contact", label: "Contact Us" },
] as const;

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HhSiteHeader() {
  const pathname = usePathname();

  return (
    <header className="hh-site-header">
      <nav className="hh-site-nav" aria-label="Primary">
        <div className="hh-site-container hh-site-nav-inner">
          <ul className="hh-site-nav-links">
            {siteNav.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={current ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href={donateFormUrl} className="hh-site-donate">
            Give / Donate
          </Link>
        </div>
      </nav>
      <p className="hh-interior-brand">
        <Link href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/helping-hands-interior-logo.png"
            alt="Helping Hands Community Service Group"
            width={2172}
            height={724}
            decoding="async"
          />
        </Link>
      </p>
    </header>
  );
}