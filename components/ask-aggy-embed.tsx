"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

export function AskAggyEmbed() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  return (
    <Script
      src="https://askaggy.com/widget.js"
      data-widget-id="afd_83496fc9-277e-45b4-85b9-071e5136bb7b"
      strategy="lazyOnload"
    />
  );
}