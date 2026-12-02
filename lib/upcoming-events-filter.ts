import { upcomingDatedEvents } from "@/lib/site-events";

function formatWhen(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function filterUpcomingHomeEvents(now = new Date()) {
  return upcomingDatedEvents(now).map((event) => ({
    when: formatWhen(event.day),
    title: event.title,
    detail: [event.time, event.place, event.detail].filter(Boolean).join(" · "),
    action: event.ics ? "Add to calendar" : "Event details",
    href: event.ics ?? event.href ?? "/events",
  }));
}