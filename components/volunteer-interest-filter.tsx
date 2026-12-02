"use client";

import { ButtonLink, TextLink } from "@/components/button-link";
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
          <li key={opp.id} className="soft-card">
            <p className="label">{opp.term === "long" ? "Ongoing" : "Seasonal / project"}</p>
            <h3 className="card-title mt-1">{opp.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed">{opp.summary}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              {opp.programHref ? (
                <ButtonLink href={opp.programHref} variant="outline">
                  Program
                </ButtonLink>
              ) : null}
              {opp.signup ? (
                <TextLink href={opp.signup.href}>{opp.signup.label}</TextLink>
              ) : null}
              {opp.contact ? (
                <TextLink href={opp.contact.href}>{opp.contact.label}</TextLink>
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