import { ButtonLink, TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { DavidFundraiserFeature } from "@/components/david-fundraiser-feature";
import { Note } from "@/components/note";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { askAggyActions } from "@/lib/ask-aggy-actions";
import { davidFundraiserPath } from "@/lib/david-garmon";
import {
  church,
  donateFormUrl,
  donationsSentence,
  taxLine,
} from "@/lib/facts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Helping Hands through the Support Helping Hands form, Tax ID 39-4766413. This is not the church offering.",
};

export default function DonatePage() {
  return (
    <InteriorV2Page
      title="Donate"
      subtitle="Support Helping Hands through the Support Helping Hands form, Tax ID 39-4766413. This is not the church offering."
    >
      <div className="hh-interior-v2-legacy-content mx-auto max-w-6xl [&>*]:max-w-3xl space-y-10 px-5 py-12">
        <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <h2 className="section-title">Donation form</h2>
          <p className="mt-3">
            Give through the Support Helping Hands form. Amounts and fields are
            on that form.
          </p>
          <ButtonLink href={donateFormUrl} className="mt-6 w-fit">
            Support Helping Hands!
          </ButtonLink>
        </section>
        <Note title="Not the church offering">
          <p>
            Gifts to the Denver United Methodist Church offering are a different
            path. This page does not use that path. Use the Support Helping Hands!
            form above.
          </p>
        </Note>

        <DavidFundraiserFeature
          actionHref={davidFundraiserPath}
          heading="h2"
        />

        <section className="space-y-4">
          <h2 className="section-title">In-kind gifts</h2>
          <ul className="list-disc space-y-3 pl-5">
            <li>
              Furnish a Future: mattresses, box springs, beds, bedding, and pillows
              in queen, full, or twin. No king sizes. Microwaves, toaster ovens,
              pots and pans, table service and tableware. Living room and bedroom
              furniture, especially sofas. Washer/dryers and               refrigerators. Please do not give large furniture, window treatments,
              pictures, books, decorative items, or king-size beds or linens. Email{" "}
              <TextLink href="mailto:faf@denverumc.org">faf@denverumc.org</TextLink>{" "}
              with a picture if possible, or call{" "}
              <TextLink href="tel:+17042692875">(704) 269-2875</TextLink>.
            </li>
            <li>
              Little Pantry: non-perishable food. Darlene Melton.{" "}
              <OpenAskAggyButton button={askAggyActions.pantryQuestion}>Ask a Question</OpenAskAggyButton>
            </li>
            <li>
              Backpacks for Kids:{" "}
              <TextLink href="https://www.amazon.com/hz/wishlist/ls/3T04DX8AF8DQ8/ref=cm_go_nav_hz">
                Amazon wishlist
              </TextLink>
              .
            </li>
            <li>
              Amy&apos;s House wish list:{" "}
              <TextLink href="https://www.amazon.com/registries/gl/guest-view/G5BP0SOVFZ75">
                Amazon registry
              </TextLink>
              .
            </li>
            <li>
              Lakewood TV: sponsor service for a room.{" "}
              <OpenAskAggyButton button={askAggyActions.lakewood}>Become a Sponsor</OpenAskAggyButton>
            </li>
            <li>Prayer shawls made by volunteers.</li>
            <li>
              First Thursday Lunch desserts. Wendi Sweet.{" "}
              <OpenAskAggyButton button={askAggyActions.lunchDesserts}>How Do I Sign Up?</OpenAskAggyButton>
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="section-title">October newsletter in-kind list</h2>
          <p>
            These items are from the October 2026 Hand Up. Most of them may be
            brought to Denver United Methodist Church Monday–Thursday, 10:00
            a.m.–3:00 p.m. Those are the church’s office hours, not a separate
            Helping Hands office schedule.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Asbury: funds for new socks and underwear.</li>
            <li>
              Backpacks: jelly in a plastic jar or bottle, vegetables, small
              cereals, grits and oatmeal packets, applesauce cups or squeeze, fruit
              cups, snacks.
            </li>
            <li>
              Fostering Grace: Walmart and fast-food gift cards; diapers in sizes
              newborn, 1, and 2; a Denver-area storage unit.
            </li>
            <li>Hesed House: snacks for check-in.</li>
            <li>Hills Chapel: shelf-stable food.</li>
            <li>
              Bridge of Love: long-grain white rice, Pueblo Lindo dry black beans,
              instant corn masa, corn and flour tortillas, and canned chili and
              black beans.
            </li>
            <li>Harbour Health: holiday sponsorship for active clients. More to come.</li>
            <li>
              Matthew 25 Ministry: clean pill bottles with no labels, brought to the
              next Helping Hands meeting.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="section-title">Fundraisers</h2>
          <h3 className="card-title">First Thursday Lunch</h3>
          <p>
            September–May. A complete meal with dessert and a drink is $10. 8x8
            pies are $12. Proceeds help local children and their families. Birdies
            is funded through this lunch. Pie orders: call the church
            office at{" "}
            <TextLink href={church.phoneHref}>{church.phone}</TextLink> or email
            Beth Bynum,{" "}
            <TextLink href="mailto:receptionist@denverumc.org">
              receptionist@denverumc.org
            </TextLink>
            .
          </p>
          <h3 className="card-title">Charlie Blackburn Memorial Golf Tournament</h3>
          <p>
            Annual one-time event. The 2026 tournament was April 27. The next date is
            Monday, April 26, 2027, 11:00 a.m.–6:00 p.m. Save the date. There is no
            course, fee, or registration link.{" "}
            <TextLink href="https://www.facebook.com/share/p/1GPqkkokeb/">
              Pictures from the 2026 tournament
            </TextLink>
            .{" "}
            <OpenAskAggyButton button={askAggyActions.golfVolunteer}>How Do I Sign Up?</OpenAskAggyButton>{" "}
            <OpenAskAggyButton button={askAggyActions.golfSponsor}>Become a Sponsor</OpenAskAggyButton>
          </p>
          <h3 className="card-title">Hesed House Fashion Show</h3>
          <p>
            From the October newsletter: November 7, 2026, 6:00–9:00 p.m., James
            Warren Citizens Center. Tickets $20.{" "}
            <TextLink href="mailto:hesedhousedirector@gmail.com">
              hesedhousedirector@gmail.com
            </TextLink>
            .
          </p>
        </section>
      </div>
    </InteriorV2Page>
  );
}
