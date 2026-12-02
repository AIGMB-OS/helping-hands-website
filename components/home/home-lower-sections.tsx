import { ButtonLink, TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { VolunteerInterestFilter } from "@/components/volunteer-interest-filter";
import { FittedPhoto } from "@/components/remote-image";
import { galleryPhotos } from "@/lib/gallery-photos";
import { askAggyActions } from "@/lib/ask-aggy-actions";
import { hhEmail } from "@/lib/facts";
import { programs } from "@/lib/programs";
import { Handshake } from "lucide-react";

const foster = programs.find((p) => p.slug === "foster");
const homeless = programs.find((p) => p.slug === "homeless");

const partnerLogos: { alt: string; src: string; href: string }[] = [];
for (const p of programs) {
  if (p.figures) {
    for (const fig of p.figures) {
      partnerLogos.push({
        alt: fig.alt,
        src: fig.src,
        href: `/programs#${p.slug}`,
      });
    }
  }
}
const uniquePartners = partnerLogos.filter(
  (item, index, arr) => arr.findIndex((x) => x.src === item.src) === index,
);

export function HomeLowerSections() {
  const galleryPreview = galleryPhotos.slice(0, 6);

  return (
    <>
      <section aria-labelledby="partners-heading" className="wrap section border-t border-border">
        <div className="flex flex-wrap items-center gap-3">
          <Handshake className="size-6 text-pine" aria-hidden="true" />
          <h2 id="partners-heading" className="section-title">
            Our Community Partners
          </h2>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed">
          Logos shown here come from published program pages.{" "}
          <TextLink href="/partners">View all partners</TextLink>.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {uniquePartners.slice(0, 8).map((partner) => (
            <li key={partner.src}>
              <a href={partner.href} className="block rounded-lg border border-border bg-card p-3">
                <FittedPhoto src={partner.src} alt={partner.alt} className="max-h-16 w-full object-contain" />
                <span className="mt-2 block text-center text-xs font-semibold">{partner.alt}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="featured-heading" className="wrap section border-t border-border">
        <h2 id="featured-heading" className="section-title">
          Featured programs
        </h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          {foster ? (
            <article className="soft-card">
              <FittedPhoto src={foster.detailImage} alt={foster.name} className="w-full" />
              <h3 className="card-title mt-4">Foster Care</h3>
              <p className="mt-2 text-sm leading-relaxed">{foster.sentence}</p>
              <ButtonLink href="/what-we-do#foster-care" className="mt-4 w-fit">
                Foster care partners
              </ButtonLink>
            </article>
          ) : null}
          {homeless ? (
            <article className="soft-card">
              <FittedPhoto src={homeless.detailImage} alt={homeless.name} className="w-full" />
              <h3 className="card-title mt-4">Homeless Services</h3>
              <p className="mt-2 text-sm leading-relaxed">
                Soul to Soul Outreach, Hesed House of Hope, Journey of Hope, and Room in the Inn.
              </p>
              <ButtonLink href="/what-we-do#homeless-services" className="mt-4 w-fit">
                Homeless ministry partners
              </ButtonLink>
            </article>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="spiritual-heading" className="wrap section border-t border-border">
        <h2 id="spiritual-heading" className="section-title">
          Spiritual Gift Connection
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed">
          Talk with ministry leads at the monthly meeting to find service that fits your gifts and
          interests. Separate duties for this name are not published.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <OpenAskAggyButton button={askAggyActions.spiritual}>How Do I Sign Up?</OpenAskAggyButton>
          <ButtonLink href="/get-involved#spiritual-gifts">Learn more</ButtonLink>
          <ButtonLink href="/who-we-are#meeting" variant="outline">
            Monthly meeting
          </ButtonLink>
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="wrap section border-t border-border">
        <h2 id="gallery-heading" className="section-title">
          Photo Gallery
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {galleryPreview.map((photo) => (
            <li key={photo.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
                loading="lazy"
              />
            </li>
          ))}
        </ul>
        <ButtonLink href="/photo-gallery" className="mt-6 w-fit">
          View full gallery
        </ButtonLink>
      </section>

      <section aria-labelledby="volunteer-home-heading" className="wrap section border-t border-border">
        <h2 id="volunteer-home-heading" className="section-title">
          Volunteer opportunities
        </h2>
        <VolunteerInterestFilter />
      </section>

      <section aria-labelledby="contact-home-heading" className="wrap section border-t border-border pb-16">
        <h2 id="contact-home-heading" className="section-title">
          Contact Us
        </h2>
        <p className="mt-3 max-w-xl leading-relaxed">
          Email Helping Hands at{" "}
          <TextLink href={`mailto:${hhEmail}`}>{hhEmail}</TextLink>, or visit the contact page for
          ministry leaders.
        </p>
        <ButtonLink href="/contact" className="mt-6 w-fit">
          Contact Us
        </ButtonLink>
      </section>
    </>
  );
}