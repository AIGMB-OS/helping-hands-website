import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { WhoWeAreV2Body } from "@/components/who-we-are-v2-body";
import { orgFullName, tagline } from "@/lib/facts";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Who We Are",
  description: `${orgFullName} serves Lincoln County through compassion, collaboration, and service.`,
};

export default function WhoWeArePage() {
  return (
    <InteriorV2Page title="Who We Are" subtitle={tagline}>
      <WhoWeAreV2Body />
    </InteriorV2Page>
  );
}