import { ButtonLink, TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { askAggyActions } from "@/lib/ask-aggy-actions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Other Ways to Join Us",
  description:
    "The Helping Hands meeting is the first Monday of each month, 10:30 a.m. to noon, in the Chapel.",
};

export default function WaysToJoinUsPage() {
  return (
    <InteriorV2Page title="Other Ways to Join Us" subtitle="You are invited to hear the many ways God is moving in this community and how you can help. If you are interested in a specific ministry, please speak with the ministry lead following the meeting.">
<div className="hh-interior-v2-legacy-content mx-auto max-w-6xl [&>*]:max-w-3xl space-y-6 px-5 py-12">
        <h2 className="section-title">First-Monday meeting</h2>
        <p>
          Helping Hands Meeting: first Monday of each month, 10:30 a.m.–12:00 p.m.,
          Chapel. The next meeting is Monday, November 2, 2026.{" "}
          <TextLink href="https://www.denverumc.org/events/helping-hands-meeting/2026-11-02.ics">
            Save to your calendar
          </TextLink>
          .
        </p>
        <div className="flex flex-wrap gap-3">
          <OpenAskAggyButton button={askAggyActions.meeting}>Message Our Team</OpenAskAggyButton>
          <ButtonLink href="/volunteer" variant="outline" className="w-fit">
            Volunteer
          </ButtonLink>
        </div>
      </div>
    </InteriorV2Page>
  );
}
