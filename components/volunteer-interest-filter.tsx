"use client";

import { ButtonLink, TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import {
  volunteerInterests,
  volunteerOpportunities,
  type VolunteerInterestId,
} from "@/lib/volunteer-opportunities";
import { useMemo, useState } from "react";

export function VolunteerInterestFilter() {
  const [selected, setSelected] = useState<VolunteerInterestId | "all">("all");

  const filtered = useMemo(() => {
    if (selected === "all") return volunteerOpportunities;
    return volunteerOpportunities.filter((o) => o.interests.includes(selected));
  }, [selected]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <FilterChip
          active={selected === "all"}
          onClick={() => setSelected("all")}
          label="All opportunities"
        />
        {volunteerInterests.map((interest) => (
          <FilterChip
            key={interest.id}
            active={selected === interest.id}
            onClick={() => setSelected(interest.id)}
            label={interest.label}
          />
        ))}
      </div>

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((opp) => (
          <li key={opp.id} id={`opportunity-${opp.id}`} className="soft-card scroll-mt-28">
            <p className="label">
              {opp.term === "long" ? "Ongoing" : "Short-term"}
              {" · "}
              {opp.cadence === "recurring" ? "Recurring opportunity" : "One-time event"}
            </p>
            <h3 className="card-title mt-1">{opp.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">
              <span className="font-semibold">What volunteers do: </span>
              {opp.summary}
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              <span className="font-semibold">Schedule and location: </span>
              {opp.schedule}
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              <span className="font-semibold">Participation requirements: </span>
              {opp.requirements}
            </p>
            {opp.leads ? (
              <p className="mt-2 text-sm leading-relaxed">
                <span className="font-semibold">Leadership: </span>
                {opp.leads}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap items-end gap-3">
              {opp.inquiry ? <InquiryButton action={opp.inquiry} /> : null}
              {opp.extraInquiries?.map((item) => (
                <InquiryButton key={item.button} action={item} />
              ))}
              {opp.programHref ? (
                <ButtonLink href={opp.programHref} variant="outline">
                  Program
                </ButtonLink>
              ) : null}
              {opp.signup ? (
                <TextLink href={opp.signup.href}>{opp.signup.label}</TextLink>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          No published opportunities match this filter.
        </p>
      ) : null}
    </div>
  );
}

function InquiryButton({
  action,
}: {
  action: { label: string; button: string; caption?: string };
}) {
  return (
    <div className="flex flex-col gap-1">
      {action.caption ? (
        <span className="text-xs font-semibold text-muted-foreground">{action.caption}</span>
      ) : null}
      <OpenAskAggyButton button={action.button}>{action.label}</OpenAskAggyButton>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
        active
          ? "border-pine bg-pine/15 text-ink"
          : "border-border bg-card text-muted-foreground hover:bg-muted"
      }`}
    >
      {label}
    </button>
  );
}
