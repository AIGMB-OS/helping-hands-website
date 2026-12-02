export type HomeNavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const homeNavItems: HomeNavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Who We Are",
    href: "/who-we-are",
    children: [
      { label: "Our story", href: "/who-we-are" },
      { label: "Monthly meeting", href: "/who-we-are#meeting" },
    ],
  },
  {
    label: "What We Do",
    href: "/what-we-do",
    children: [
      { label: "Overview", href: "/what-we-do" },
      { label: "All programs", href: "/programs" },
      { label: "Foster care", href: "/what-we-do#foster-care" },
      { label: "Homeless services", href: "/what-we-do#homeless-services" },
    ],
  },
  {
    label: "Get Involved",
    href: "/get-involved",
    children: [
      { label: "Volunteer", href: "/get-involved#volunteer" },
      { label: "Calendar", href: "/get-involved#calendar" },
      { label: "Events", href: "/events" },
      { label: "Golf tournament", href: "/get-involved#golf" },
    ],
  },
  {
    label: "Need Help?",
    href: "/get-help",
    children: [
      { label: "Get help overview", href: "/get-help" },
      { label: "Little Pantry", href: "/programs/the-little-pantry" },
      { label: "Furnish a Future", href: "/programs/furnish-a-future" },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact",
    children: [
      { label: "Contact Helping Hands", href: "/contact" },
      { label: "Partners", href: "/partners" },
    ],
  },
];

export const homeNavCards = [
  {
    title: "Who We Are",
    description: "Our history, mission and community impact",
    href: "/who-we-are",
  },
  {
    title: "What We Do",
    description: "Programs, partnerships and services",
    href: "/what-we-do",
  },
  {
    title: "Get Involved",
    description: "Volunteer, events, calendar and more",
    href: "/get-involved",
  },
  {
    title: "Need Help?",
    description: "Find resources and support",
    href: "/get-help",
  },
  {
    title: "Contact Us",
    description: "Get in touch with Helping Hands",
    href: "/contact",
  },
] as const;