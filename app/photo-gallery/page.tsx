import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { PhotoGalleryGrid } from "@/components/photo-gallery-grid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo gallery",
  description:
    "Photographs from Helping Hands ministries and community service, from published sources.",
};

export default function PhotoGalleryPage() {
  return (
    <InteriorV2Page title="Photo Gallery" subtitle="Authentic photographs from published ministry pages. Tap an image to enlarge.">
<div className="hh-interior-v2-legacy-content mx-auto max-w-6xl px-5 pb-12">
        <PhotoGalleryGrid />
      </div>
    </InteriorV2Page>
  );
}