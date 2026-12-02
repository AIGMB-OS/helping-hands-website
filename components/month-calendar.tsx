"use client";

import { TextLink } from "@/components/button-link";
import { OpenAskAggyButton } from "@/components/contact/open-ask-aggy-button";
import { recurringMarkersForDay } from "@/lib/calendar-recurring";
import type { CalendarEntry } from "@/lib/site-events";
import { eventsInMonth, recurringSchedules, upcomingDatedEvents } from "@/lib/site-events";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/** Stable anchor for prerender; real “today” applied after mount when `now` is omitted. */
const PRERENDER_NOW = new Date(2026, 11, 1);

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function firstWeekday(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function formatDisplayDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

type MonthCalendarProps = {
  now?: Date;
  enableMonthNavigation?: boolean;
};

export function MonthCalendar({ now, enableMonthNavigation = false }: MonthCalendarProps) {
  const [resolvedNow, setResolvedNow] = useState<Date>(() => now ?? PRERENDER_NOW);

  useEffect(() => {
    if (now) {
      setResolvedNow(now);
      return;
    }
    setResolvedNow(new Date());
  }, [now]);

  const [viewDate, setViewDate] = useState(() => {
    const base = now ?? PRERENDER_NOW;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  useEffect(() => {
    setViewDate(
      new Date(resolvedNow.getFullYear(), resolvedNow.getMonth(), 1)
    );
  }, [resolvedNow]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthEvents = useMemo(
    () => eventsInMonth(year, month, resolvedNow),
    [year, month, resolvedNow]
  );
  const allUpcoming = useMemo(() => upcomingDatedEvents(resolvedNow), [resolvedNow]);
  const totalDays = daysInMonth(year, month);
  const startPad = firstWeekday(year, month);

  const monthLabel = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const eventsByDay = useMemo(() => {
    const map = new Map<number, CalendarEntry[]>();
    for (const event of monthEvents) {
      const day = new Date(`${event.day}T12:00:00`).getDate();
      const list = map.get(day) ?? [];
      list.push(event);
      map.set(day, list);
    }
    return map;
  }, [monthEvents]);

  const cells: (number | null)[] = [
    ...Array.from({ length: startPad }, () => null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  function shiftMonth(delta: number) {
    setViewDate((d) => new Date(d.getFullYear(), d.getMonth() + delta, 1));
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-2">
          {enableMonthNavigation ? (
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card"
              aria-label="Previous month"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
          ) : null}
          <h3 className="card-title">{monthLabel}</h3>
          {enableMonthNavigation ? (
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card"
              aria-label="Next month"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="inline-flex items-center gap-2">
            <span className="size-3 rounded-sm bg-secondary" aria-hidden="true" />
            One-time event
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-3 rounded-sm bg-pine/35" aria-hidden="true" />
            Recurring
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted-foreground">
        {weekdays.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <ol className="mt-1 grid grid-cols-7 gap-1 text-sm" aria-label={`Calendar for ${monthLabel}`}>
        {cells.map((day, index) => {
          if (day === null) {
            return <li key={`pad-${index}`} className="min-h-16 rounded-md bg-muted/30" />;
          }
          const dayEvents = eventsByDay.get(day) ?? [];
          const recurring = recurringMarkersForDay(year, month, day);
          return (
            <li
              key={day}
              className="min-h-16 rounded-md border border-border bg-card p-1 text-left"
            >
              <span className="text-xs font-semibold">{day}</span>
              {recurring.map((ev) => (
                <p
                  key={ev.id}
                  className="mt-0.5 rounded bg-pine/20 px-1 py-0.5 text-[10px] leading-tight text-ink"
                >
                  {ev.title}
                </p>
              ))}
              {dayEvents.map((ev) => (
                <p
                  key={ev.id}
                  className="mt-0.5 rounded bg-secondary px-1 py-0.5 text-[10px] leading-tight"
                >
                  {ev.title}
                </p>
              ))}
            </li>
          );
        })}
      </ol>

      <section className="mt-8 space-y-3" aria-labelledby="upcoming-dated-heading">
        <h4 id="upcoming-dated-heading" className="card-title">
          Upcoming dates
        </h4>
        {allUpcoming.length === 0 ? (
          <p className="text-sm text-muted-foreground">No upcoming dated events are listed.</p>
        ) : (
          <ul className="space-y-3">
            {allUpcoming.map((ev) => (
              <li key={ev.id} className="soft-card">
                <p className="label">{formatDisplayDate(ev.day)}</p>
                <p className="card-title mt-1">{ev.title}</p>
                <p className="mt-1 text-sm">
                  {ev.time}
                  {ev.place ? ` · ${ev.place}` : ""}
                </p>
                {ev.detail ? <p className="mt-2 text-sm leading-relaxed">{ev.detail}</p> : null}
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  One-time event
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                  {ev.href ? <TextLink href={ev.href}>Event details</TextLink> : null}
                  {ev.ics ? <TextLink href={ev.ics}>Add to calendar</TextLink> : null}
                  {ev.volunteerHref ? (
                    <TextLink href={ev.volunteerHref}>Details</TextLink>
                  ) : null}
                  {ev.volunteerButton ? (
                    <OpenAskAggyButton button={ev.volunteerButton}>
                      {ev.volunteerLabel || "How Do I Sign Up?"}
                    </OpenAskAggyButton>
                  ) : null}
                  {ev.sponsorButton ? (
                    <OpenAskAggyButton button={ev.sponsorButton}>Become a Sponsor</OpenAskAggyButton>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8 space-y-3" aria-labelledby="recurring-heading">
        <h4 id="recurring-heading" className="card-title">
          Recurring opportunities
        </h4>
        <ul className="space-y-2">
          {recurringSchedules.map((item) => (
            <li
              key={item.id}
              className="rounded-lg border border-pine/25 bg-pine/10 px-3 py-2 text-sm"
            >
              <span className="font-semibold">{item.title}</span>
              <span className="text-muted-foreground"> — {item.time}</span>
              {item.place ? <span className="text-muted-foreground"> · {item.place}</span> : null}
              {item.detail ? (
                <p className="mt-1 text-muted-foreground">{item.detail}</p>
              ) : null}
              <div className="mt-2 flex flex-wrap items-center gap-3">
                {item.href ? <TextLink href={item.href}>Details</TextLink> : null}
                {item.ics ? <TextLink href={item.ics}>Add to calendar</TextLink> : null}
                {item.volunteerHref ? (
                  <TextLink href={item.volunteerHref}>Details</TextLink>
                ) : null}
                {item.volunteerButton ? (
                  <OpenAskAggyButton button={item.volunteerButton}>
                    {item.volunteerLabel || "How Do I Sign Up?"}
                  </OpenAskAggyButton>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}