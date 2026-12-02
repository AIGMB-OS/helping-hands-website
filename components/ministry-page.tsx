import { ButtonLink, TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { InteriorV2Page } from "@/components/hh-interior-v2/interior-v2-page";
import { programs, type Program, type ProgramInquiry } from "@/lib/programs";

const accessCopy: Record<string, string[]> = {
  asbury: [
    "School shopping is listed for November 3, and Sunrise shopping for November 7, both 9:00 a.m.–2:30 p.m.",
  ],
  "furnish-a-future": [
    "Tuesday sorting is published as 10:00 a.m.–noon and as 9:00–11:00 a.m. Mission Depot is open Tuesdays 9:00–11:00 a.m., or by appointment.",
  ],
};

function InquiryButtons({ actions }: { actions: ProgramInquiry[] }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      {actions.map((action) => (
        <div key={action.button} className="flex flex-col gap-1">
          {action.caption ? (
            <span className="text-xs font-semibold text-muted-foreground">{action.caption}</span>
          ) : null}
          <OpenAskAggyButton button={action.button}>{action.label}</OpenAskAggyButton>
        </div>
      ))}
    </div>
  );
}

export function MinistryPage({ slug }: { slug: string }) {
  const program = programs.find((item) => item.slug === slug);

  if (!program) {
    return null;
  }

  const extra = accessCopy[program.slug] ?? [];
  const shown = new Set(program.paragraphs);
  const access = extra.filter((line) => !shown.has(line));

  return (
    <InteriorV2Page title={program.name} subtitle={program.sentence}>
      <div className="hh-interior-v2-legacy-content mx-auto max-w-6xl [&>*]:max-w-3xl space-y-8 px-5 py-12">
        {program.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {access.length > 0 ? (
          <section className="space-y-3">
            <h2 className="section-title">How to access</h2>
            {access.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </section>
        ) : null}

        {program.contacts && program.contacts.length > 0 ? (
          <section className="space-y-3">
            <h2 className="section-title">Contact</h2>
            <ul className="space-y-3">
              {program.contacts.map((contact) => (
                <li key={contact.label}>
                  {contact.href ? (
                    <TextLink href={contact.href}>{contact.label}</TextLink>
                  ) : (
                    contact.label
                  )}
                  {contact.inquiry ? (
                    <InquiryButtons actions={[contact.inquiry]} />
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {program.inquiries ? <InquiryButtons actions={program.inquiries} /> : null}

        {program.links && program.links.length > 0 ? (
          <ul className="space-y-2">
            {program.links.map((link) => (
              <li key={link.href}>
                <TextLink href={link.href}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
        ) : null}

        <ButtonLink href="/get-help" variant="outline" className="w-fit">
          Get Help
        </ButtonLink>
      </div>
    </InteriorV2Page>
  );
}

export function ministryMetadata(slug: string) {
  const program = programs.find((item) => item.slug === slug) as Program;
  return {
    title: program.name,
    description: program.sentence,
  };
}
