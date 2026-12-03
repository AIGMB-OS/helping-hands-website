import { handUpArchive, missionParagraph } from "@/lib/facts";
import { programGroups, programs, type Program } from "@/lib/programs";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./hh-work.css";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Programs, partner ministries, and community collaborations—each with published contacts and links.",
};

const localPage: Record<string, string> = {
  "little-pantry": "/programs/the-little-pantry",
  backpacks: "/programs/backpacks-for-kids",
  asbury: "/programs/asbury-resource-center",
  "furnish-a-future": "/programs/furnish-a-future",
};

const fosterCardHints = [
  "foster care and adoption",
  "The Advocate Mission",
  "Fostering Grace",
  "Child Advocacy Center",
  "Orchard Home",
  "Guardian ad Litem",
];

function requireProgram(slug: string) {
  const program = programs.find((item) => item.slug === slug);
  if (!program) {
    throw new Error(`Missing program ${slug}`);
  }
  return program;
}

function pickLink(program: Program, hint: string) {
  const matches =
    program.links?.filter((link) => link.label.includes(hint) && link.href.startsWith("http")) ??
    [];
  const site = matches.find((link) => !link.label.includes("Facebook"));
  return (site ?? matches[0])?.href ?? `/programs#${program.slug}`;
}

function primaryHref(program: Program) {
  if (localPage[program.slug]) return localPage[program.slug];
  const site = program.links?.find((link) => {
    if (!link.href.startsWith("http")) return false;
    const label = link.label.toLowerCase();
    if (label.includes("facebook")) return false;
    if (link.href.toLowerCase().includes(".pdf")) return false;
    if (label.includes("calendar") || label.includes("event")) return false;
    return true;
  });
  return site?.href ?? `/programs#${program.slug}`;
}

function figureHref(program: Program, alt: string) {
  if (program.slug === "homeless") {
    if (alt === "Soul to Soul") return pickLink(program, "Soul to Soul");
    if (alt === "Hesed House") return pickLink(program, "Hesed");
    if (alt === "Journey of Hope") return pickLink(program, "Journey of Hope");
    return `/programs#${program.slug}`;
  }
  return primaryHref(program);
}

function liveHref(href: string) {
  if (href === "https://www.theadvocate.us/") return "https://theadvocate.us/";
  return href.split("+").join("%2B");
}

function WorkLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const external = href.startsWith("http://") || href.startsWith("https://");
  const dest = external ? liveHref(href) : href;
  if (!external) {
    return (
      <Link href={dest} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={dest} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function WhatWeDoPage() {
  const foster = requireProgram("foster");
  const fosterCareHref = pickLink(foster, "foster care and adoption");
  const heroLede = `${missionParagraph.split(". ")[0]}.`;
  const groupName = new Map(programGroups.map((group) => [group.id, group.title]));
  const fosterCards = (foster.figures ?? []).map((figure, index) => ({
    ...figure,
    href: pickLink(foster, fosterCardHints[index] ?? figure.alt),
  }));
  const moreMinistries = programs.filter((program) => program.slug !== "foster");

  return (
    <main className="hh-work">
      <section className="hh-hero" aria-labelledby="hh-hero-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hh-hero-photo"
          src={foster.image}
          alt="Hands holding paper cutouts of a family"
          fetchPriority="high"
        />
        <div className="hh-hero-inner">
          <div className="hh-hero-copy">
            <p className="hh-eyebrow">Welcome to</p>
            <h1 id="hh-hero-title">Helping Hands Community Service Group</h1>
            <p className="hh-hero-lede">{heroLede}</p>
            <div className="hh-hero-actions">
              <Link className="hh-btn" href="#hh-programs">
                Explore Our Programs →
              </Link>
              <Link className="hh-btn-line" href="/who-we-are">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="hh-wrap">
        <section className="hh-intro" aria-labelledby="hh-intro-title">
          <div>
            <h2 id="hh-intro-title">What We Do</h2>
            <p>
              Programs, partner ministries, and community collaborations—each with
              published contacts and links.
            </p>
          </div>
          <Link className="hh-text-link" href="/programs">
            View all programs →
          </Link>
        </section>

        <section className="hh-section hh-feature" aria-labelledby="hh-foster-title">
          <div className="hh-feature-copy">
            <p className="hh-kicker">Our focus</p>
            <h2 id="hh-foster-title">Foster Care Services</h2>
            <p>
              {foster.sentence} Lincoln County DSS provides services to assist
              families in overcoming crises.
            </p>
            <WorkLink className="hh-btn" href={fosterCareHref}>
              Learn More About Foster Care →
            </WorkLink>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hh-banner"
            src={foster.detailImage}
            alt="Foster Family Ministry"
          />
        </section>

        <section className="hh-section" id="hh-programs" aria-labelledby="hh-programs-title">
          <div className="hh-section-head">
            <div>
              <p className="hh-kicker">Our services</p>
              <h2 id="hh-programs-title">Explore Our Programs</h2>
            </div>
            <p>Click on a program below to learn more about how we serve our community.</p>
          </div>
          <div className="hh-cards">
            {fosterCards.map((card) => (
              <WorkLink key={card.src} href={card.href}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.src} alt={card.alt} />
              </WorkLink>
            ))}
          </div>
        </section>

        {moreMinistries.map((program) => (
          <section key={program.slug} className="hh-section" id={program.slug} aria-labelledby={`${program.slug}-title`}>
            <div className="hh-feature">
              <div className="hh-feature-copy">
                <p className="hh-kicker">{groupName.get(program.group)}</p>
                <h2 id={`${program.slug}-title`}>{program.name}</h2>
                <p>{program.sentence}</p>
                <WorkLink className="hh-btn" href={primaryHref(program)}>
                  Learn More →
                </WorkLink>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="hh-banner" src={program.detailImage} alt={program.name} />
            </div>
            {program.figures && program.figures.length > 0 ? (
              <div className="hh-cards hh-cards-after">
                {program.figures.map((figure) => (
                  <WorkLink key={figure.src} href={figureHref(program, figure.alt)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={figure.src} alt={figure.alt} />
                  </WorkLink>
                ))}
              </div>
            ) : null}
          </section>
        ))}

        <section className="hh-section hh-archive" id="hand-up-list" aria-labelledby="hh-archive-title">
          <div>
            <p className="hh-kicker">Resources</p>
            <h2 id="hh-archive-title">The Hand Up Archive</h2>
            <ol className="hh-pdfs">
              {handUpArchive.map((issue) => (
                <li key={issue.href}>
                  <a href={liveHref(issue.href)} target="_blank" rel="noopener noreferrer">
                    {issue.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <aside className="hh-doc">
            <h3>Need a document?</h3>
            <p>The Hand Up is the Helping Hands newsletter. Issues are PDF downloads.</p>
            <Link className="hh-btn" href="#hand-up-list">
              View All Documents →
            </Link>
          </aside>
        </section>

        <section className="hh-section hh-lead" aria-labelledby="hh-lead-title">
          <div>
            <p className="hh-kicker">Leadership &amp; contact</p>
            <h2 id="hh-lead-title">Leadership contacts</h2>
            <p>
              Ministry-specific emails and phones are on each program card and on{" "}
              <Link className="hh-text-link" href="/contact">
                Contact Us
              </Link>
              .
            </p>
          </div>
          <aside className="hh-contact-card">
            <h3>Have questions or want to get involved?</h3>
            <p>Write Helping Hands from the contact page.</p>
            <Link className="hh-btn hh-btn-navy" href="/contact">
              Contact Us →
            </Link>
          </aside>
        </section>
      </div>
    </main>
  );
}
