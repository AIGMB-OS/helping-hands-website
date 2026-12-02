import { askAggyActions } from "@/lib/ask-aggy-actions";

export type CalendarEntry = {
  id: string;
  title: string;
  /** ISO date YYYY-MM-DD (local event day) */
  day: string;
  time: string;
  place?: string;
  recurring?: boolean;
  detail?: string;
  href?: string;
  ics?: string;
  volunteerHref?: string;
  /** Exact Ask Aggy dashboard button label. */
  volunteerButton?: string;
  volunteerLabel?: string;
  sponsorButton?: string;
};

/** Recurring schedules (shown on calendar in recurring color). */
export const recurringSchedules: CalendarEntry[] = [
  {
    id: "hh-meeting",
    title: "Helping Hands Meeting",
    day: "recurring",
    time: "First Monday, 10:30 a.m.–12:00 p.m.",
    place: "Chapel",
    recurring: true,
    detail:
      "You are invited to hear the many ways God is moving in this community and how you can help. Speak with a ministry lead after the meeting.",
    volunteerHref: "/who-we-are#meeting",
    volunteerButton: askAggyActions.meeting,
    volunteerLabel: "Message Our Team",
    ics: "https://www.denverumc.org/events/helping-hands-meeting/2026-11-02.ics",
  },
  {
    id: "first-thursday",
    title: "First Thursday Lunch",
    day: "recurring",
    time: "First Thursday Sep–May, 11:00 a.m.–1:00 p.m.",
    place: "FLC",
    recurring: true,
    detail: "Complete meal with dessert and drink is $10. 8x8 pies are $12.",
    href: "/programs#first-thursday",
    volunteerButton: askAggyActions.lunch,
    volunteerLabel: "How Do I Sign Up?",
  },
  {
    id: "prayer-shawl",
    title: "Prayer Shawl Ministry",
    day: "recurring",
    time: "Monthly, library",
    recurring: true,
    href: "/programs#prayer-shawl",
    volunteerButton: askAggyActions.prayer,
    volunteerLabel: "How Do I Sign Up?",
  },
  {
    id: "sewing-ladies",
    title: "Sewing Ladies",
    day: "recurring",
    time: "Mondays, 9:00 a.m.–noon",
    recurring: true,
    href: "/programs#sewing-ladies",
    volunteerButton: askAggyActions.sewing,
    volunteerLabel: "How Do I Sign Up?",
  },
  {
    id: "faf-sort",
    title: "Furnish a Future sorting",
    day: "recurring",
    time: "Tuesdays (see program page for published hours)",
    recurring: true,
    href: "/programs#furnish-a-future",
    volunteerButton: askAggyActions.fafSort,
    volunteerLabel: "How Do I Sign Up?",
  },
];

export const datedEvents: CalendarEntry[] = [
  {
    id: "meeting-2026-11-02",
    title: "Helping Hands Meeting",
    day: "2026-11-02",
    time: "10:30 a.m.–12:00 p.m.",
    place: "Chapel",
    href: "https://www.denverumc.org/events/helping-hands-meeting/2026-11-02",
    ics: "https://www.denverumc.org/events/helping-hands-meeting/2026-11-02.ics",
    volunteerHref: "/who-we-are#meeting",
    volunteerButton: askAggyActions.meeting,
    volunteerLabel: "Message Our Team",
  },
  {
    id: "lunch-2026-11-05",
    title: "First Thursday Lunch",
    day: "2026-11-05",
    time: "11:00 a.m.–1:00 p.m.",
    place: "FLC",
    href: "https://www.denverumc.org/events/first-thursday-lunch/2026-11-05",
    ics: "https://www.denverumc.org/events/first-thursday-lunch/2026-11-05.ics",
    volunteerButton: askAggyActions.lunch,
    volunteerLabel: "How Do I Sign Up?",
  },
  {
    id: "prayer-2026-10-18",
    title: "Prayer Shawl Ministry",
    day: "2026-10-18",
    time: "4:00–6:00 p.m.",
    place: "Library",
    href: "https://www.denverumc.org/events/prayer-shawl-ministry/2026-10-18",
    ics: "https://www.denverumc.org/events/prayer-shawl-ministry/2026-10-18.ics",
    volunteerButton: askAggyActions.prayer,
    volunteerLabel: "How Do I Sign Up?",
  },
  {
    id: "golf-2027-04-26",
    title: "Charlie Blackburn Memorial Golf Tournament",
    day: "2027-04-26",
    time: "11:00 a.m.–6:00 p.m.",
    detail: "Save the date",
    href: "https://www.denverumc.org/events/golf-tournament/2027-04-26",
    volunteerHref: "/get-involved#golf",
    volunteerButton: askAggyActions.golfVolunteer,
    volunteerLabel: "How Do I Sign Up?",
    sponsorButton: askAggyActions.golfSponsor,
  },
];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function upcomingDatedEvents(now = new Date()) {
  const today = startOfDay(now).getTime();
  return datedEvents
    .filter((e) => startOfDay(new Date(`${e.day}T12:00:00`)).getTime() >= today)
    .sort((a, b) => a.day.localeCompare(b.day));
}

export function eventsInMonth(year: number, month: number, now = new Date()) {
  const upcoming = upcomingDatedEvents(now);
  return upcoming.filter((e) => {
    const d = new Date(`${e.day}T12:00:00`);
    return d.getFullYear() === year && d.getMonth() === month;
  });
}