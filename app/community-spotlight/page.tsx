import { CommunityStoryForm } from "@/components/community-story-form";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Share a Community Story",
  description:
    "Is there a person in the community you think we should spotlight? Someone helping others or a story you want to share? We'd love to hear about it.",
};

export default function CommunitySpotlightPage() {
  return (
    <InteriorV2Page title="Share a Community Story" subtitle="Is there a person in the community you think we should spotlight? Someone helping others or a story you want to share? We&apos;d love to hear about it.">
<div className="hh-interior-v2-legacy-content mx-auto max-w-6xl [&>*]:max-w-3xl px-5 py-12">
        <div className="rounded-xl border border-border bg-card p-5 sm:p-8">
          <CommunityStoryForm />
        </div>
      </div>
    </InteriorV2Page>
  );
}
