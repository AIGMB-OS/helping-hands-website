import { askAggyActions } from "@/lib/ask-aggy-actions";

export const upcomingEvents = [
  {
    when: "Sunday, October 18, 2026",
    title: "Prayer Shawl Ministry",
    detail: "4:00–6:00 p.m. · Library. Recurring ministry; this is one published date.",
    action: "Add to calendar",
    href: "https://www.denverumc.org/events/prayer-shawl-ministry/2026-10-18.ics",
    inquiries: [{ label: "How Do I Sign Up?", button: askAggyActions.prayer }],
  },
  {
    when: "Monday, November 2, 2026",
    title: "Helping Hands Meeting",
    detail: "10:30 a.m.–12:00 p.m. · Chapel. One date of the recurring meeting.",
    action: "Add to calendar",
    href: "https://www.denverumc.org/events/helping-hands-meeting/2026-11-02.ics",
    inquiries: [{ label: "Message Our Team", button: askAggyActions.meeting }],
  },
  {
    when: "Thursday, November 5, 2026",
    title: "First Thursday Lunch",
    detail: "11:00 a.m.–1:00 p.m. · FLC · $10. One date of the recurring lunch.",
    action: "Add to calendar",
    href: "https://www.denverumc.org/events/first-thursday-lunch/2026-11-05.ics",
    inquiries: [{ label: "How Do I Sign Up?", button: askAggyActions.lunch }],
  },
  {
    when: "Monday, April 26, 2027",
    title: "Charlie Blackburn Memorial Golf Tournament",
    detail: "11:00 a.m.–6:00 p.m. · Save the date. One-time event. Volunteer duties and sponsorship levels are not published.",
    action: "Event page",
    href: "https://www.denverumc.org/events/golf-tournament/2027-04-26",
    inquiries: [
      { label: "How Do I Sign Up?", button: askAggyActions.golfVolunteer },
      { label: "Become a Sponsor", button: askAggyActions.golfSponsor },
    ],
  },
];
