import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { DavidFundraiserFeature } from "@/components/david-fundraiser-feature";
import {
  davidFundraiserDescription,
  davidFundraiserTitle,
} from "@/lib/david-garmon";
import { donateFormUrl } from "@/lib/facts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: davidFundraiserTitle,
  description: davidFundraiserDescription,
};

export default function DavidGarmonPage() {
  return (
    <InteriorV2Page title={davidFundraiserTitle} subtitle={davidFundraiserDescription}>
      <div className="hh-interior-v2-legacy-content mx-auto max-w-6xl px-5 py-12 md:py-16">
        <DavidFundraiserFeature heading="h2" actionHref={donateFormUrl} />
      </div>
    </InteriorV2Page>
  );
}