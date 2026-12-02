import { ButtonLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { DavidFundraiserFeature } from "@/components/david-fundraiser-feature";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { davidFundraiserPath } from "@/lib/david-garmon";
import { upcomingEvents } from "@/lib/upcoming-events";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upcoming Events",
  description:
    "David Garmon's half-triathlon fundraiser and the next dated Helping Hands gatherings.",
};

export default function UpcomingEventsPage() {
  return (
    <InteriorV2Page title="Upcoming Events" subtitle="David Garmon&apos;s fundraiser, and the next dated gatherings.">
<div className="hh-interior-v2-legacy-content mx-auto max-w-6xl space-y-8 px-5 py-12">
        <DavidFundraiserFeature actionHref={davidFundraiserPath} />
        <ul className="grid gap-4 md:grid-cols-2">
          {upcomingEvents.map((event) => (
            <li key={event.href} className="soft-card">
              <p className="label">{event.when}</p>
              <h2 className="card-title mt-2">{event.title}</h2>
              <p className="mt-1 flex-1 text-sm leading-relaxed">{event.detail}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ButtonLink href={event.href} variant="outline" className="w-fit">
                  {event.action}
                </ButtonLink>
                {event.inquiries.map((item) => (
                  <OpenAskAggyButton key={item.button} button={item.button}>
                    {item.label}
                  </OpenAskAggyButton>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <ButtonLink href="/events" variant="outline" className="w-fit">
          All events
        </ButtonLink>
      </div>
    </InteriorV2Page>
  );
}
