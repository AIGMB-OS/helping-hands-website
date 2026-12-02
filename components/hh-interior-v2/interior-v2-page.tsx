import { HhInteriorV2TitleBanner } from "@/components/hh-interior-v2/hh-interior-v2-title-banner";
import type { ReactNode } from "react";

export function InteriorV2Page({
  title,
  subtitle,
  breadcrumbLabel,
  children,
}: {
  title: string;
  subtitle: string;
  breadcrumbLabel?: string;
  children: ReactNode;
}) {
  return (
    <main className="hh-interior-v2">
      <HhInteriorV2TitleBanner
        title={title}
        subtitle={subtitle}
        breadcrumbLabel={breadcrumbLabel}
      />
      {children}
    </main>
  );
}