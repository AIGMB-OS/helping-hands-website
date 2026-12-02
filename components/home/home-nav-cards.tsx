import { homeNavCards } from "@/lib/home-nav";
import {
  ArrowRight,
  Calendar,
  Heart,
  HeartHandshake,
  Mail,
  Users,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";

const icons: Record<(typeof homeNavCards)[number]["title"], ComponentType<{ className?: string }>> = {
  "Who We Are": Users,
  "What We Do": HeartHandshake,
  "Get Involved": Calendar,
  "Need Help?": Heart,
  "Contact Us": Mail,
};

export function HomeNavCards() {
  return (
    <section aria-labelledby="home-cards-heading" className="home-nav-cards">
      <h2 id="home-cards-heading" className="sr-only">
        Main sections
      </h2>
      <ul className="home-nav-cards-grid home-nav-cards-inner">
        {homeNavCards.map((card) => {
          const Icon = icons[card.title];
          return (
            <li key={card.href} className="home-nav-card-li">
              <Link href={card.href} className="home-nav-card">
                <Icon className="home-nav-card-icon" aria-hidden="true" />
                <h3 className="home-nav-card-title">{card.title}</h3>
                <p className="home-nav-card-desc">{card.description}</p>
                <span className="home-nav-card-arrow" aria-hidden="true">
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}