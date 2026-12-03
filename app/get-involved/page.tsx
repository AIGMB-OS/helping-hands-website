import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { MonthCalendar } from "@/components/month-calendar";
import { davidFundraiserMatch, davidFundraiserPath } from "@/lib/david-garmon";
import { donateFormUrl, handUpArchive, handUpLatest } from "@/lib/facts";
import {
  programs,
  supportProgram,
  type Program,
  type ProgramContact,
  type ProgramInquiry,
  type ProgramLink,
} from "@/lib/programs";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "../programs/hp-programs.css";
import "./hp-calendar.css";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer, attend events, join ministries, and support Helping Hands in Lincoln County.",
};

export const instant = false;

type CardModel = {
  id: string;
  name: string;
  blurb: string;
  paragraphs: string[];
  schedule?: string[];
  contacts?: ProgramContact[];
  inquiries?: ProgramInquiry[];
  links?: ProgramLink[];
  churches?: string[];
  historical: string[];
  historicalLinks?: ProgramLink[];
};

function bySlug(slug: string) {
  const program = programs.find((item) => item.slug === slug);
  if (!program) throw new Error(`Missing program ${slug}`);
  return program;
}

function liveHref(href: string) {
  if (href === "https://www.theadvocate.us/") return "https://theadvocate.us/";
  return href.split("+").join("%2B");
}

function programCard(
  program: Program,
  tweak?: {
    omitParagraphs?: string[];
    omitSchedule?: string[];
    omitLinkLabels?: string[];
  },
): CardModel {
  const omitParagraphs = new Set(tweak?.omitParagraphs ?? []);
  const omitSchedule = new Set(tweak?.omitSchedule ?? []);
  const omitLinks = new Set(tweak?.omitLinkLabels ?? []);
  return {
    id: program.slug,
    name: program.name,
    blurb: program.sentence,
    paragraphs: program.paragraphs.filter((paragraph) => !omitParagraphs.has(paragraph)),
    schedule: program.schedule?.filter((item) => !omitSchedule.has(item)),
    contacts: program.contacts,
    inquiries: program.inquiries,
    links: program.links?.filter((link) => !omitLinks.has(link.label)),
    historical: [
      ...program.paragraphs.filter((paragraph) => omitParagraphs.has(paragraph)),
      ...(program.schedule?.filter((item) => omitSchedule.has(item)) ?? []),
      ...(program.notes ?? []),
    ],
    historicalLinks: program.links?.filter((link) => omitLinks.has(link.label)),
  };
}

function HpLink({ href, children }: { href: string; children: ReactNode }) {
  const dest = liveHref(href);
  if (dest.startsWith("/")) {
    return (
      <Link className="hp-link" href={dest}>
        {children}
      </Link>
    );
  }
  if (dest.startsWith("mailto:") || dest.startsWith("tel:")) {
    return (
      <a className="hp-link" href={dest}>
        {children}
      </a>
    );
  }
  return (
    <a className="hp-link" href={dest} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Inquiry({ action }: { action: ProgramInquiry }) {
  return (
    <div className="hp-actions">
      {action.caption ? <span className="hp-caption">{action.caption}</span> : null}
      <OpenAskAggyButton className="hp-ask" button={action.button}>
        {action.label}
      </OpenAskAggyButton>
    </div>
  );
}

function HpCard({ card }: { card: CardModel }) {
  const schedule = card.schedule?.filter(Boolean) ?? [];
  const links = card.links ?? [];
  const historical = card.historical.filter(Boolean);
  const historicalLinks = card.historicalLinks ?? [];
  return (
    <details className="hp-card" id={card.id}>
      <summary>
        <span className="hp-card-name">{card.name}</span>
        <span className="hp-card-blurb">{card.blurb}</span>
        <span className="hp-card-toggle" data-hp-toggle>
          Read more
        </span>
      </summary>
      <div className="hp-card-body">
        {card.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {card.churches && card.churches.length > 0 ? (
          <>
            <h4>Churches</h4>
            <ul>
              {card.churches.map((church) => (
                <li key={church}>{church}</li>
              ))}
            </ul>
          </>
        ) : null}
        {schedule.length > 0 ? (
          <>
            <h4>Schedule</h4>
            <ul>
              {schedule.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}
        {card.contacts?.map((contact) => (
          <p key={contact.label}>
            {contact.href ? <HpLink href={contact.href}>{contact.label}</HpLink> : contact.label}
            {contact.inquiry ? <Inquiry action={contact.inquiry} /> : null}
          </p>
        ))}
        {card.inquiries?.map((action) => (
          <Inquiry key={action.button} action={action} />
        ))}
        {links.length > 0 ? (
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <HpLink href={link.href}>{link.label}</HpLink>
              </li>
            ))}
          </ul>
        ) : null}
        {historical.length > 0 || historicalLinks.length > 0 ? (
          <div className="hp-historical">
            <h4>Historical notes</h4>
            {historical.map((note) => (
              <p key={note}>{note}</p>
            ))}
            {historicalLinks.length > 0 ? (
              <ul>
                {historicalLinks.map((link) => (
                  <li key={link.href}>
                    <HpLink href={link.href}>{link.label}</HpLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
    </details>
  );
}

function Icon({ name }: { name: "basket" | "school" | "heart" | "tools" | "people" | "calendar" }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "basket") {
    return (
      <svg {...common}>
        <path d="M4 9h16l-1.2 10H5.2L4 9z" />
        <path d="M8 9c0-3 1.8-5 4-5s4 2 4 5" />
      </svg>
    );
  }
  if (name === "school") {
    return (
      <svg {...common}>
        <path d="M3 10 12 5l9 5-9 5-9-5z" />
        <path d="M7 12.5V17c2 1.5 8 1.5 10 0v-4.5" />
      </svg>
    );
  }
  if (name === "heart") {
    return (
      <svg {...common}>
        <path d="M12 19s-7-4.2-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.8-7 9-7 9z" />
      </svg>
    );
  }
  if (name === "tools") {
    return (
      <svg {...common}>
        <path d="M14 7a3 3 0 0 0 4 4l-8 8-3-1 1-3 6-8z" />
        <path d="M5 15l4 4" />
      </svg>
    );
  }
  if (name === "people") {
    return (
      <svg {...common}>
        <circle cx="8" cy="9" r="2.2" />
        <circle cx="16" cy="9" r="2.2" />
        <path d="M4.5 18c.6-2.2 2.2-3.3 3.5-3.3S11 15.8 11.5 18" />
        <path d="M12.5 18c.6-2.2 2.2-3.3 3.5-3.3s2.9 1.1 3.5 3.3" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </svg>
  );
}

const categoryTiles = [
  { href: "#food-goods", name: "Food & Goods", tone: "hp-green", icon: "basket" },
  { href: "#families-schools", name: "Families & Schools", tone: "hp-blue", icon: "school" },
  { href: "#foster-care", name: "Foster Care", tone: "hp-gold", icon: "heart" },
  { href: "#practical-care", name: "Practical Care", tone: "hp-lav", icon: "tools" },
  { href: "#community-partners", name: "Community Partners", tone: "hp-aqua", icon: "people" },
  { href: "#events-fundraising", name: "Events & Fundraising", tone: "hp-peach", icon: "calendar" },
] as const;

export default function GetInvolvedPage() {
  const foster = bySlug("foster");
  const homeless = bySlug("homeless");
  const missional = bySlug("missional-network");
  const prayer = bySlug("prayer-shawl");
  const lunch = bySlug("first-thursday");
  const rake = bySlug("rake-n-run");
  const churchLine = missional.paragraphs.find((paragraph) => paragraph.startsWith("Churches named:"));
  const churches = churchLine
    ? churchLine
        .replace(/^Churches named:\s*/, "")
        .replace(/\.$/, "")
        .split(", ")
        .map((church) => church.trim())
        .filter(Boolean)
    : [];

  const food = [
    "little-pantry",
    "backpacks",
    "community-garden",
    "asbury",
    "furnish-a-future",
    "elcm",
  ].map((slug) => programCard(bySlug(slug)));

  const families = ["birdies", "school-mentoring", "love-denver", "moms-munchkins", "sunrise"].map(
    (slug) => programCard(bySlug(slug)),
  );

  const fosterIntro: CardModel = {
    id: "foster",
    name: foster.name,
    blurb: foster.sentence,
    paragraphs: [foster.sentence],
    historical: foster.notes?.filter((note) => note.includes("Be Present")) ?? [],
  };

  const fosterCards: CardModel[] = [
    {
      id: "lincoln-county-dss",
      name: "Lincoln County DSS",
      blurb: "Services are provided to assist families in overcoming crises.",
      paragraphs: [foster.paragraphs[0]],
      contacts: foster.contacts?.filter((contact) => contact.label.includes("Amy Ramsey")),
      links: foster.links?.filter((link) => link.label.includes("DSS")),
      historical: foster.notes?.filter((note) => note.includes("82 children")) ?? [],
    },
    {
      id: "advocate-mission",
      name: "The Advocate Mission",
      blurb: foster.paragraphs[1],
      paragraphs: [foster.paragraphs[1]],
      links: foster.links?.filter((link) => link.label === "The Advocate Mission"),
      historical: [],
    },
    {
      id: "fostering-grace",
      name: "Fostering Grace",
      blurb: foster.paragraphs[2],
      paragraphs: [foster.paragraphs[2]],
      links: foster.links?.filter((link) => link.label.includes("Fostering Grace")),
      historical: foster.notes?.filter((note) => note.includes("Fostering Grace")) ?? [],
    },
    {
      id: "child-advocacy-center",
      name: "Child Advocacy Center",
      blurb: foster.paragraphs[3],
      paragraphs: [foster.paragraphs[3]],
      contacts: foster.contacts?.filter((contact) => contact.label.includes("Sue Gauthier")),
      links: foster.links?.filter((link) => link.label === "Child Advocacy Center"),
      historical: [],
    },
    {
      id: "sipes-orchard-home",
      name: "Sipe’s Orchard Home",
      blurb: foster.paragraphs[4],
      paragraphs: [foster.paragraphs[4]],
      links: foster.links?.filter((link) => link.label.includes("Orchard")),
      historical: foster.notes?.filter((note) => note.includes("Sipe")) ?? [],
    },
    {
      id: "guardian-ad-litem",
      name: "Guardian ad Litem",
      blurb: foster.paragraphs[5],
      paragraphs: [foster.paragraphs[5]],
      contacts: foster.contacts?.filter((contact) => contact.label.includes("Lilly Fostvedt")),
      links: foster.links?.filter((link) => link.label.includes("Guardian")),
      historical: [],
    },
  ];

  const care = [
    programCard(bySlug("building-repair")),
    programCard(bySlug("sewing-ladies")),
    programCard(prayer, {
      omitParagraphs: [prayer.paragraphs[2]],
      omitSchedule: [prayer.schedule?.[1] ?? ""],
      omitLinkLabels: prayer.links?.map((link) => link.label) ?? [],
    }),
    programCard(bySlug("lakewood-tv")),
    programCard(rake, {
      omitLinkLabels: rake.links?.map((link) => link.label) ?? [],
    }),
  ];

  const homelessIntro: CardModel = {
    id: "homeless",
    name: homeless.name,
    blurb: homeless.sentence,
    paragraphs: [homeless.sentence, homeless.paragraphs[4]],
    historical: [],
  };

  const partnerCards: CardModel[] = [
    {
      id: "soul-to-soul",
      name: "Soul to Soul Outreach",
      blurb: homeless.paragraphs[0],
      paragraphs: [homeless.paragraphs[0]],
      contacts: homeless.contacts?.filter((contact) => contact.label.includes("Soul to Soul")),
      links: homeless.links?.filter((link) => link.label.includes("Soul to Soul")),
      historical: homeless.notes?.filter((note) => note.includes("Soul to Soul")) ?? [],
    },
    {
      id: "hesed-house",
      name: "The Hesed House of Hope",
      blurb: homeless.paragraphs[1],
      paragraphs: [homeless.paragraphs[1]],
      links: homeless.links?.filter((link) => link.label.includes("Hesed")),
      historical: homeless.notes?.filter((note) => note.includes("Hesed")) ?? [],
    },
    {
      id: "journey-of-hope",
      name: "Journey of Hope",
      blurb: homeless.paragraphs[2],
      paragraphs: [homeless.paragraphs[2]],
      links: homeless.links?.filter((link) => link.label.includes("Journey of Hope")),
      historical: homeless.notes?.filter((note) => note.includes("Journey of Hope")) ?? [],
    },
    {
      id: "room-in-the-inn",
      name: "Room in the Inn",
      blurb: homeless.paragraphs[3],
      paragraphs: [homeless.paragraphs[3]],
      contacts: homeless.contacts?.filter((contact) => contact.label.includes("Room in the Inn")),
      historical: [],
    },
    programCard(bySlug("harbour-health")),
    programCard(bySlug("amys")),
    {
      ...programCard(missional, {}),
      paragraphs: missional.paragraphs.filter((paragraph) => paragraph !== churchLine),
      churches,
    },
  ];

  const events = [
    programCard(lunch, {
      omitSchedule: [lunch.schedule?.[1] ?? ""],
      omitLinkLabels: lunch.links?.map((link) => link.label) ?? [],
    }),
    programCard(bySlug("golf")),
    {
      id: "support-helping-hands",
      name: supportProgram.name,
      blurb: supportProgram.sentence,
      paragraphs: [supportProgram.sentence, davidFundraiserMatch],
      links: [
        { label: "Support Helping Hands!", href: donateFormUrl },
        { label: "David Garmon's fundraiser", href: davidFundraiserPath },
      ],
      historical: [],
    } satisfies CardModel,
  ];

  return (
    <main className="hp-page">
      <section className="hp-hero" aria-labelledby="hp-hero-title">
        <div className="hp-hero-inner">
          <p className="hp-eyebrow">Helping Hands Community Service Group</p>
          <h1 id="hp-hero-title">Find Your Way to Serve</h1>
          <p className="hp-hero-lede">
            Make a difference in Lincoln County. Explore our ministries, volunteer
            opportunities, community partnerships and upcoming events.
          </p>
          <div className="hp-hero-actions">
            <Link className="hp-btn" href="/get-involved">
              Find a Volunteer Opportunity →
            </Link>
            <a className="hp-btn-line" href={donateFormUrl}>
              Support Our Mission
            </a>
          </div>
        </div>
      </section>

      <div className="hp-wrap hp-body">
        <h2>Explore Our Programs</h2>
        <nav className="hp-cats" aria-label="Program categories">
          {categoryTiles.map((tile) => (
            <a key={tile.href} className={`hp-cat ${tile.tone}`} href={tile.href}>
              <Icon name={tile.icon} />
              <span>{tile.name}</span>
            </a>
          ))}
        </nav>

        <section className="hp-calendar" id="calendar" aria-label="Calendar">
          <MonthCalendar enableMonthNavigation />
        </section>

        <Category
          id="food-goods"
          tone="hp-green-band"
          icon="basket"
          title="Food & Goods"
          lede="Providing essential resources to our neighbors."
          cards={food}
        />
        <Category
          id="families-schools"
          tone="hp-blue-band"
          icon="school"
          title="Families & Schools"
          lede="Helping children and families thrive."
          cards={families}
        />
        <Category
          id="foster-care"
          tone="hp-gold-band"
          icon="heart"
          title="Foster Care"
          lede="Supporting vulnerable children and their families."
          intro={fosterIntro}
          cards={fosterCards}
        />
        <Category
          id="practical-care"
          tone="hp-lav-band"
          icon="tools"
          title="Practical Care"
          lede="Use your time, talents and skills to help others."
          cards={care}
        />
        <Category
          id="community-partners"
          tone="hp-aqua-band"
          icon="people"
          title="Community Partners"
          lede="Working together across Lincoln County."
          intro={homelessIntro}
          cards={partnerCards}
        />
        <Category
          id="events-fundraising"
          tone="hp-peach-band"
          icon="calendar"
          title="Events & Fundraising"
          lede="Bringing our community together to support our ministries."
          cards={events}
        />

        <section className="hp-news" id="hand-up-newsletter" aria-labelledby="hp-news-title">
          <div>
            <h2 id="hp-news-title">The Hand Up Newsletter</h2>
            <p>The Hand Up is the Helping Hands newsletter. The latest issue is October 2026.</p>
          </div>
          <div className="hp-news-actions">
            <a className="hp-btn" href={liveHref(handUpLatest.href)} target="_blank" rel="noopener noreferrer">
              Read Latest Issue →
            </a>
            <a className="hp-btn-line" href="#hand-up-archive">
              Browse Archive
            </a>
          </div>
        </section>

        <section className="hp-archive" id="hand-up-archive" aria-labelledby="hp-archive-title">
          <h2 id="hp-archive-title">Newsletter archive</h2>
          <p>Issues are PDF downloads.</p>
          <ol>
            {handUpArchive.map((issue) => (
              <li key={issue.href}>
                <a href={liveHref(issue.href)} target="_blank" rel="noopener noreferrer">
                  {issue.label}
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="hp-give" aria-labelledby="hp-give-title">
          <h2 id="hp-give-title">Everyone Has Something to Give</h2>
          <p>
            Join us at our monthly Helping Hands meeting or connect with our team to find the
            right opportunity to serve.
          </p>
          <Link className="hp-btn" href="/get-involved">
            Get Involved Today →
          </Link>
        </section>
      </div>

      <script
        id="hp-card-toggle"
        dangerouslySetInnerHTML={{
          __html: `(function () {
          function label(card) {
            var el = card.querySelector("[data-hp-toggle]");
            if (!el) return;
            el.textContent = card.open ? "Show less" : "Read more";
          }
          function openFromHash() {
            var id = (location.hash || "").replace(/^#/, "");
            if (!id) return;
            var target = document.getElementById(decodeURIComponent(id));
            if (!target) return;
            var card = target.matches && target.matches("details.hp-card")
              ? target
              : (target.closest ? target.closest("details.hp-card") : null);
            if (!card) return;
            card.open = true;
            label(card);
          }
          document.querySelectorAll("details.hp-card").forEach(function (card) {
            label(card);
            card.addEventListener("toggle", function () { label(card); });
          });
          openFromHash();
          window.addEventListener("hashchange", openFromHash);
        })();`,
        }}
      />
    </main>
  );
}

function Category({
  id,
  tone,
  icon,
  title,
  lede,
  intro,
  cards,
}: {
  id: string;
  tone: string;
  icon: "basket" | "school" | "heart" | "tools" | "people" | "calendar";
  title: string;
  lede: string;
  intro?: CardModel;
  cards: CardModel[];
}) {
  return (
    <section className="hp-section" id={id} aria-labelledby={`${id}-title`}>
      <div className={`hp-band ${tone}`}>
        <Icon name={icon} />
        <div>
          <h3 id={`${id}-title`}>{title}</h3>
          <p>{lede}</p>
        </div>
      </div>
      {intro ? (
        <div className="hp-intro">
          <HpCard card={intro} />
        </div>
      ) : null}
      <div className="hp-grid">
        {cards.map((card) => (
          <HpCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}
