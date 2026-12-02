import { ButtonLink, TextLink } from "@/components/button-link";
import { HandUpSpotlight } from "@/components/hand-up-spotlight";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { FittedPhoto } from "@/components/remote-image";
import { handUpArchive } from "@/lib/facts";
import { programs } from "@/lib/programs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "We bring Lincoln County together through ministries, partners, and community service.",
};

const foster = programs.find((p) => p.slug === "foster");
const homeless = programs.find((p) => p.slug === "homeless");
const elcm = programs.find((p) => p.slug === "elcm");

const elcmBrochure =
  "https://dq5pwpg1q8ru0.cloudfront.net/2025/11/12/03/05/20/8542e8fa-5d59-410a-a1a8-91e19f90cd6e/ELCM%20Info.pdf";

export default function WhatWeDoPage() {
  return (
    <InteriorV2Page
      title="What We Do"
      subtitle="Programs, partner ministries, and community collaborations—each with published contacts and links."
    >
      <div className="hh-interior-v2-legacy-content mx-auto max-w-6xl space-y-12 px-5 py-12">
        <div className="banner">
          <div>
            <h2 className="section-title">Explore all ministries</h2>
            <p className="mt-2 leading-relaxed">
              Descriptions, schedules, leadership contacts, partner photographs, and Facebook
              links are on each program card.
            </p>
          </div>
          <ButtonLink href="/programs">View all programs</ButtonLink>
        </div>

        {foster ? (
          <section id="foster-care" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
            <h2 className="section-title">Foster care services</h2>
            <FittedPhoto src={foster.detailImage} alt={foster.name} className="max-h-56 w-full" />
            <p className="max-w-3xl leading-relaxed">{foster.sentence}</p>
            {foster.figures ? (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {foster.figures.map((fig) => (
                  <li key={fig.src}>
                    <FittedPhoto src={fig.src} alt={fig.alt} className="w-full" />
                  </li>
                ))}
              </ul>
            ) : null}
            <ButtonLink href="/programs#foster" variant="outline">
              Foster partners &amp; contacts
            </ButtonLink>
          </section>
        ) : null}

        {homeless ? (
          <section id="homeless-services" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
            <h2 className="section-title">Homeless services</h2>
            <FittedPhoto src={homeless.detailImage} alt={homeless.name} className="max-h-56 w-full" />
            <p className="max-w-3xl leading-relaxed">
              Partner efforts include Soul to Soul Outreach, Hesed House of Hope, Journey of
              Hope, and Room in the Inn.
            </p>
            {homeless.figures ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {homeless.figures.map((fig) => (
                  <li key={fig.src}>
                    <FittedPhoto src={fig.src} alt={fig.alt} className="w-full" />
                  </li>
                ))}
              </ul>
            ) : null}
            <ButtonLink href="/programs#homeless" variant="outline">
              Homeless ministry partners
            </ButtonLink>
          </section>
        ) : null}

        {elcm ? (
          <section className="scroll-mt-28 border-t border-border pt-10">
            <h2 className="section-title">Downloadable brochure</h2>
            <p className="mt-3 max-w-2xl leading-relaxed">
              East Lincoln Christian Ministry publishes{" "}
              <TextLink href={elcmBrochure}>ELCM Info.pdf</TextLink>.
            </p>
          </section>
        ) : null}

        <HandUpSpotlight id="hand-up" archiveHref="#hand-up-list" />

        <section id="hand-up-list" className="scroll-mt-28 space-y-4 border-t border-border pt-10">
          <h2 className="section-title">The Hand Up archive</h2>
          <ol className="list-decimal space-y-2 pl-5">
            {handUpArchive.map((issue) => (
              <li key={issue.href}>
                <TextLink href={issue.href}>{issue.label}</TextLink>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-border pt-10">
          <h2 className="section-title">Leadership contacts</h2>
          <p className="mt-3 max-w-2xl leading-relaxed">
            Ministry-specific emails and phones are on each program card and on{" "}
            <TextLink href="/contact">Contact Us</TextLink>.
          </p>
        </section>
      </div>
    </InteriorV2Page>
  );
}