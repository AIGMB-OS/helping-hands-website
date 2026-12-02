"use client";

import { HhInteriorV2HeartIcon } from "@/components/who-we-are-v2-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Home" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/get-help", label: "Need Help?" },
  { href: "/contact", label: "Contact Us" },
] as const;

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.includes("#")) return pathname === href.split("#")[0];
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HhInteriorV2Header() {
  const pathname = usePathname();

  return (
    <header className="hh-interior-v2-header">
      <nav className="hh-interior-v2-nav" aria-label="Primary">
        <div className="hh-interior-v2-wrap hh-interior-v2-nav-inner">
          <ul className="hh-interior-v2-nav-links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/donate" className="hh-interior-v2-donate">
            <HhInteriorV2HeartIcon filled />
            Give / Donate
          </Link>
        </div>
      </nav>
      <p className="hh-interior-v2-brand">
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