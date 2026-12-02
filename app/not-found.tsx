import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <InteriorV2Page title="Page not found" subtitle="That page is not on this site.">
      <div className="hh-interior-v2-legacy-content mx-auto max-w-6xl [&>*]:max-w-3xl px-5 py-16">
        <p className="mt-4 text-lg">
          Helping Hands does not have a page at this address. Try Home, Get Help, Programs,
          Partners, Volunteer, Donate, Events, Who We Are, or Contact.
        </p>
        <ButtonLink href="/" className="mt-8 w-fit">
          Back to home
        </ButtonLink>
      </div>
    </InteriorV2Page>
  );
}