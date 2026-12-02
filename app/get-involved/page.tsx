import { ButtonLink, TextLink } from "@/components/button-link";
import { MonthCalendar } from "@/components/month-calendar";
import { MonthlyFeaturedFlyers } from "@/components/monthly-featured-flyers";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { FittedPhoto } from "@/components/remote-image";
import { VolunteerInterestFilter } from "@/components/volunteer-interest-filter";
import { hhEmail } from "@/lib/facts";
import { programs } from "@/lib/programs";
import type { Metadata } from "next";
import { Suspense } from "react";

const golf = programs.find((p) => p.slug === "golf");
const firstThursday = programs.find((p) => p.slug === "first-thursday");
const missional = programs.find((p) => p.slug === "missional-network");
const prayerShawl = programs.find((p) => p.slug === "prayer-shawl");
const harbour = programs.find((p) => p.slug === "harbour-health");

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer, attend events, join ministries, and support Helping Hands in Lincoln County.",
};

export const instant = false;

export default function GetInvolvedPage() {
  return (
    <InteriorV2Page title="Get Involved" subtitle="Volunteer opportunities, community events, and ways to participate across Lincoln County.">
<div className="hh-interior-v2-legacy-content mx-auto max-w-6xl space-y-14 px-5 py-12">
        <Suspense fallback={null}>
          <MonthlyFeaturedFlyers />
        </Suspense>

        <section id="calendar" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
          <h2 className="section-title">Calendar</h2>
          <MonthCalendar enableMonthNavigation />
          <ButtonLink href="/events" variant="outline" className="w-fit">
            Full events list
          </ButtonLink>
        </section>

        <section id="first-thursday" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
          <h2 className="section-title">First Thursday Lunch</h2>
          {firstThursday ? (
            <FittedPhoto
              src={firstThursday.detailImage}
              alt={firstThursday.name}
              className="max-h-52 w-full"
            />
          ) : null}
          <p className="max-w-3xl leading-relaxed">
            First Thursday Lunch is prepared and sold on the first Thursday of each month,
            September–May. Proceeds help local children and families. Volunteer shifts:
            Wednesday before lunch at 9:00 a.m. in the FLC to pick chicken; Thursday
            11:00 a.m.–1:00 p.m. to serve and clean up. Contact{" "}
            <TextLink href="mailto:denzilmbell@gmail.com">denzilmbell@gmail.com</TextLink>.
            Desserts:{" "}
            <TextLink href="mailto:wendi.sweet@denverumc.org">wendi.sweet@denverumc.org</TextLink>
            .
          </p>
          <ButtonLink href="/programs#first-thursday" variant="outline">
            Menu, prices, and pie orders
          </ButtonLink>
        </section>

        <section id="volunteer" className="scroll-mt-28 space-y-6 border-t border-border pt-10">
          <h2 className="section-title">Find a volunteer opportunity</h2>
          <p className="max-w-2xl text-sm leading-relaxed">
            Filter by interest. Every listing uses published ministry contacts or signup
            links.
          </p>
          <VolunteerInterestFilter />
          <ButtonLink href="/volunteer" variant="outline">
            Printable volunteer directory
          </ButtonLink>
        </section>

        <section id="golf" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
          <h2 className="section-title">Charlie Blackburn Memorial Golf Tournament</h2>
          {golf ? (
            <FittedPhoto src={golf.detailImage} alt={golf.name} className="max-h-52 w-full" />
          ) : null}
          <p className="max-w-3xl leading-relaxed">
            Our annual golf tournament supports ministries and fellowship. Save the date:
            Monday, April 26, 2027, 11:00 a.m.–6:00 p.m.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="https://www.denverumc.org/events/golf-tournament/2027-04-26">
              Event page
            </ButtonLink>
            <ButtonLink
              href="https://www.facebook.com/share/p/1GPqkkokeb/"
              variant="outline"
            >
              2026 tournament photos
            </ButtonLink>
          </div>
        </section>

        <section id="special-interests" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
          <h2 className="section-title">Ways to serve by focus</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li>
              <TextLink href="/programs#missional-network">Missional Network</TextLink> —
              community workdays and family events
            </li>
            <li>
              Children and schools —{" "}
              <TextLink href="/programs#birdies">Birdies</TextLink>,{" "}
              <TextLink href="/programs#backpacks">Backpacks for Kids</TextLink>,{" "}
              <TextLink href="/programs#love-denver">Love Denver</TextLink>,{" "}
              <TextLink href="/programs#sunrise">Sunrise Resource Center</TextLink>
            </li>
            <li>
              Foster and youth —{" "}
              <TextLink href="/programs#foster">Foster Family Ministry</TextLink>, including
              Sipe&apos;s Orchard Home
            </li>
          </ul>
        </section>

        {missional ? (
          <section id="churches" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
            <h2 className="section-title">Participating churches</h2>
            <p className="max-w-3xl leading-relaxed">
              Missional Network partner churches include Bethel, Denver, Ebenezer, Fairfield,
              Hill&apos;s Chapel, New Covenant, Rock Hill, Salem, St. James, Tucker&apos;s
              Grove, and Webb&apos;s Chapel.
            </p>
            <ButtonLink href="/programs#missional-network" variant="outline">
              Missional Network
            </ButtonLink>
          </section>
        ) : null}

        <section id="equipping" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
          <h2 className="section-title">Equipping our community</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {prayerShawl ? (
              <article className="soft-card">
                <h3 className="card-title">Prayer Shawl Ministry</h3>
                <p className="mt-2 text-sm leading-relaxed">{prayerShawl.sentence}</p>
                <ButtonLink href="/programs#prayer-shawl" variant="outline" className="mt-4 w-fit">
                  Learn more
                </ButtonLink>
              </article>
            ) : null}
            {harbour ? (
              <article className="soft-card">
                <h3 className="card-title">Harbour Health</h3>
                <p className="mt-2 text-sm leading-relaxed">
                  Partner — pregnancy support and referrals via the published Harbour Health
                  website.
                </p>
                <ButtonLink href="/programs#harbour-health" variant="outline" className="mt-4 w-fit">
                  Program page
                </ButtonLink>
              </article>
            ) : null}
          </div>
        </section>

        <section id="spiritual-gifts" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
          <h2 className="section-title">Connect your gifts with service</h2>
          <p className="max-w-3xl leading-relaxed">
            Attend the first-Monday meeting or email{" "}
            <TextLink href={`mailto:${hhEmail}`}>{hhEmail}</TextLink> to talk with a ministry
            lead about how you would like to serve.
          </p>
          <ButtonLink href="/who-we-are#meeting" variant="outline">
            Monthly meeting
          </ButtonLink>
        </section>

        <section className="border-t border-border pt-10">
          <ButtonLink href="/donate" variant="dark">
            Support Helping Hands
          </ButtonLink>
        </section>
      </div>
    </InteriorV2Page>
  );
}