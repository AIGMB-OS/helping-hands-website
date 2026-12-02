import { TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { askAggyActions } from "@/lib/ask-aggy-actions";
import { church, hhEmail } from "@/lib/facts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Helping Hands at helpinghandsdenvernc@gmail.com or send a message through our site contact form.",
};

export default function ContactPage() {
  return (
    <InteriorV2Page
      title="Contact Us"
      subtitle="Reach Helping Hands by email or send us a message through the contact form on this site."
    >
      <div className="hh-interior-v2-legacy-content mx-auto max-w-6xl space-y-12 px-5 py-12">
        <section className="space-y-4">
          <h2 className="section-title">Helping Hands</h2>
          <p className="max-w-2xl">
            For questions about Helping Hands programs, volunteering, donations, or
            how to get help, use the email below or open the message form.
          </p>
          <p>
            <TextLink href={`mailto:${hhEmail}`}>{hhEmail}</TextLink>
          </p>
          <OpenAskAggyButton className="mt-2" button={askAggyActions.meeting}>
            Message Our Team
          </OpenAskAggyButton>
        </section>

        <section className="border-t border-border pt-10">
          <h2 className="section-title">{church.name}</h2>
          <p className="mt-3 max-w-2xl">
            Denver United Methodist Church is where Helping Hands was founded and
            where several activities meet. This is church location and phone
            information—not a separate Helping Hands office listing.
          </p>
          <address className="mt-5 space-y-1 not-italic">
            <p>{church.street}</p>
            <p>Mailing address: {church.mailing}</p>
            <p>
              <TextLink href={church.phoneHref}>{church.phone}</TextLink>
            </p>
            <p>{church.hours}</p>
            <p>
              <TextLink href={church.map}>Map</TextLink>
            </p>
          </address>
        </section>
      </div>
    </InteriorV2Page>
  );
}