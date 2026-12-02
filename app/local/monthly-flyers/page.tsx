import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { LocalMonthlyFlyersForm } from "@/components/local-monthly-flyers-form";
import { localFlyerToolsAllowed, readMonthlyFlyersFile } from "@/lib/monthly-flyers-fs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Monthly flyers (local)",
  robots: { index: false, follow: false },
};

export default async function LocalMonthlyFlyersPage() {
  if (!localFlyerToolsAllowed()) notFound();
  const initialFlyers = await readMonthlyFlyersFile();

  return (
    <InteriorV2Page
      title="Monthly featured flyers"
      subtitle="Local tool for updating featured flyers on Get Involved."
    >
      <div className="hh-interior-v2-legacy-content mx-auto max-w-3xl px-5 py-12">
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Set up to four flyers for Get Involved. Upload images here; they are saved under{" "}
          <code className="text-xs">public/content/flyers/</code> and listed in{" "}
          <code className="text-xs">content/monthly-flyers.json</code>. The public section stays
          hidden until at least one flyer is active for today&apos;s date.
        </p>
        <div className="mt-8">
          <LocalMonthlyFlyersForm initialFlyers={initialFlyers} />
        </div>
      </div>
    </InteriorV2Page>
  );
}