"use client";

import { HhInteriorV2Header } from "@/components/hh-interior-v2/hh-interior-v2-header";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return <HhInteriorV2Header />;
}

export function SkipLink() {
  return (
    <a
      href="#content"
      className="absolute top-3 left-3 z-[70] -translate-y-24 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}