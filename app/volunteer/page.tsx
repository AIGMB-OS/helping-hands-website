import { ButtonLink, TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { Note } from "@/components/note";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { askAggyActions } from "@/lib/ask-aggy-actions";
import { hhEmail } from "@/lib/facts";
import { volunteerOpportunities } from "@/lib/volunteer-opportunities";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "The Helping Hands monthly meeting and a ministry-by-ministry volunteer directory.",
};

export default function VolunteerPage() {
  return (
    <InteriorV2Page title="Volunteer" subtitle="You are invited to hear the many ways God is moving in this community and how you can help. If you are interested in a specific ministry, please speak with the ministry lead following the meeting.">
      <div className="hh-interior-v2-legacy-content mx-auto max-w-6xl space-y-8 px-5 py-12">
        <Note title="Start with a ministry lead">
          <p>
            Each ministry has its own way to help. The Helping Hands address is{" "}
            <TextLink href={`mailto:${hhEmail}`}>{hhEmail}</TextLink>. Use Message Our
            Team for the first-Monday meeting.
          </p>
          <OpenAskAggyButton className="mt-3" button={askAggyActions.meeting}>
            Message Our Team
          </OpenAskAggyButton>
        </Note>
        <p className="max-w-3xl">
          Helping Hands Meeting: first Monday of each month, 10:30 a.m.–12:00 p.m.,
          Chapel. The published next meeting on this directory is Monday, November 2,
          2026.{" "}
          <TextLink href="https://www.denverumc.org/events/helping-hands-meeting/2026-11-02.ics">
            Save to your calendar
          </TextLink>
          .
        </p>

        {volunteerOpportunities.map((opp) => (
          <section key={opp.id} id={opp.id} className="max-w-3xl scroll-mt-28 border-t border-border pt-6">
            <p className="label">
              {opp.term === "long" ? "Ongoing" : "Short-term"}
              {" · "}
              {opp.cadence === "recurring" ? "Recurring opportunity" : "One-time event"}
            </p>
            <h2 className="section-title mt-1">{opp.title}</h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed">
              <p>
                <span className="font-semibold">What volunteers do: </span>
                {opp.summary}
              </p>
              <p>
                <span className="font-semibold">Schedule and location: </span>
                {opp.schedule}
              </p>
              <p>
                <span className="font-semibold">Participation requirements: </span>
                {opp.requirements}
              </p>
              {opp.leads ? (
                <p>
                  <span className="font-semibold">Leadership: </span>
                  {opp.leads}
                </p>
              ) : null}
            </div>
            <div className="mt-4 flex flex-wrap items-end gap-3">
              {opp.inquiry ? (
                <div className="flex flex-col gap-1">
                  {opp.inquiry.caption ? (
                    <span className="text-xs font-semibold text-muted-foreground">{opp.inquiry.caption}</span>
                  ) : null}
                  <OpenAskAggyButton button={opp.inquiry.button}>{opp.inquiry.label}</OpenAskAggyButton>
                </div>
              ) : null}
              {opp.extraInquiries?.map((item) => (
                <div key={item.button} className="flex flex-col gap-1">
                  {item.caption ? (
                    <span className="text-xs font-semibold text-muted-foreground">{item.caption}</span>
                  ) : null}
                  <OpenAskAggyButton button={item.button}>{item.label}</OpenAskAggyButton>
                </div>
              ))}
              {opp.programHref ? (
                <ButtonLink href={opp.programHref} variant="outline">
                  Program
                </ButtonLink>
              ) : null}
              {opp.signup ? <TextLink href={opp.signup.href}>{opp.signup.label}</TextLink> : null}
            </div>
          </section>
        ))}
      </div>
    </InteriorV2Page>
  );
}
