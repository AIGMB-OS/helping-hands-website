"use client";

import { HhInteriorV2Footer } from "@/components/hh-interior-v2/hh-interior-v2-footer";
import { usePathname } from "next/navigation";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  return <HhInteriorV2Footer />;
}