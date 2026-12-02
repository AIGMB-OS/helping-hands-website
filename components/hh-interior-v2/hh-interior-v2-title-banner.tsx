import { HhInteriorV2HeroWaves } from "@/components/who-we-are-v2-icons";
import Link from "next/link";

export function HhInteriorV2TitleBanner({
  title,
  subtitle,
  breadcrumbLabel,
}: {
  title: string;
  subtitle: string;
  breadcrumbLabel?: string;
}) {
  const crumb = breadcrumbLabel ?? title;

  return (
    <div className="hh-interior-v2-title-band">
      <HhInteriorV2HeroWaves />
      <div className="hh-interior-v2-wrap">
        <nav className="hh-interior-v2-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="hh-interior-v2-page-title">{title}</h1>
        <p className="hh-interior-v2-page-subtitle">{subtitle}</p>
      </div>
    </div>
  );
}