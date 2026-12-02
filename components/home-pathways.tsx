import { ButtonLink } from "@/components/button-link";
import {
  HandHelping,
  Heart,
  Images,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";

const pathways = [
  {
    title: "Who We Are",
    text: "Our story, independent nonprofit status, and monthly meeting.",
    href: "/who-we-are",
    icon: Users,
  },
  {
    title: "What We Do",
    text: "Ministries, partners, foster and homeless services, and The Hand Up.",
    href: "/what-we-do",
    icon: Sparkles,
  },
  {
    title: "Get Involved",
    text: "Volunteer, events, calendar, and ways to serve.",
    href: "/get-involved",
    icon: Heart,
  },
  {
    title: "Contact Us",
    text: "Email Helping Hands and find ministry leaders.",
    href: "/contact",
    icon: Mail,
  },
  {
    title: "Need Help?",
    text: "Food, clothing, furniture, and partner resources.",
    href: "/get-help",
    icon: HandHelping,
  },
] as const;

export function HomePathways() {
  return (
    <section aria-labelledby="pathways-heading" className="bg-muted/40">
      <div className="wrap section">
        <h2 id="pathways-heading" className="section-title">
          Explore Helping Hands
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed">
          Helping Hands Community Service Group is an independent 501(c)(3) serving Lincoln
          County. Start with any of the paths below—the same five destinations in the main
          menu.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pathways.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <article className="soft-card h-full">
                  <span className="icon-chip">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="card-title mt-3">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed">{item.text}</p>
                  <ButtonLink href={item.href} variant="outline" className="mt-4 w-fit">
                    {item.title}
                  </ButtonLink>
                </article>
              </li>
            );
          })}
          <li>
            <article className="soft-card h-full">
              <span className="icon-chip">
                <Images className="size-4" aria-hidden="true" />
              </span>
              <h3 className="card-title mt-3">Photo gallery</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed">
                Published photographs from ministries and community service.
              </p>
              <ButtonLink href="/photo-gallery" variant="outline" className="mt-4 w-fit">
                View gallery
              </ButtonLink>
            </article>
          </li>
        </ul>
      </div>
    </section>
  );
}