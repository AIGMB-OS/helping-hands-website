import { TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { Note } from "@/components/note";
import { FittedPhoto } from "@/components/remote-image";
import { Badge } from "@/components/ui/badge";
import type { Program, ProgramInquiry } from "@/lib/programs";

function InquiryButtons({ actions }: { actions: ProgramInquiry[] }) {
  return (
    <div className="mt-3 flex flex-wrap items-end gap-3">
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

export function ProgramBlock({ program }: { program: Program }) {
  return (
    <article id={program.slug} className="scroll-mt-28 flex h-full flex-col border-t border-border pt-5">
      <FittedPhoto src={program.detailImage} alt={program.name} className="w-full" />
      <div className="mt-4">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="card-title">{program.name}</h3>
            {program.badge ? <Badge variant="secondary">{program.badge}</Badge> : null}
          </div>
          <div className="mt-5 space-y-4 text-base leading-relaxed">
            {program.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {program.schedule ? (
            <ul className="mt-5 list-disc space-y-1 pl-5">
              {program.schedule.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {program.contacts ? (
            <ul className="mt-5 space-y-3">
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
          ) : null}
          {program.inquiries ? <InquiryButtons actions={program.inquiries} /> : null}
          {program.links ? (
            <ul className="mt-4 space-y-1">
              {program.links.map((link) => (
                <li key={link.href}>
                  <TextLink href={link.href}>{link.label}</TextLink>
                </li>
              ))}
            </ul>
          ) : null}
          {program.notes?.map((note) => (
            <div key={note} className="mt-4">
              <Note>{note}</Note>
            </div>
          ))}
          {program.figures ? (
            <div className="mt-6 grid grid-cols-1 gap-3">
              {program.figures.map((figure) => (
                <figure key={figure.src} className="space-y-2">
                  <FittedPhoto src={figure.src} alt={figure.alt} className="w-full" />
                  <figcaption className="text-sm text-muted-foreground">{figure.alt}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
      </div>
    </article>
  );
}
