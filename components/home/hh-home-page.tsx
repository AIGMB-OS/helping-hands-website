import { HhInteriorV2Footer } from "@/components/hh-interior-v2/hh-interior-v2-footer";
import {
  HhHeroWave,
  HhIconCalendar,
  HhIconFile,
  HhIconFoster,
  HhIconGrad,
  HhIconHeart,
  HhIconHeartHand,
  HhIconHome,
  HhIconMail,
  HhIconMapPin,
  HhIconSofa,
  HhIconUsers,
} from "@/components/home/hh-home-svgs";
import { church, donateFormUrl, handUpLatest } from "@/lib/facts";
import { homeNavCards } from "@/lib/home-nav";
import type { MonthlyFlyer } from "@/lib/monthly-flyers";
import Link from "next/link";

const categoryIcons = [
  HhIconUsers,
  HhIconHeartHand,
  HhIconCalendar,
  HhIconHeart,
  HhIconMail,
] as const;

const programs = [
  { title: "Foster Care Support", href: "/what-we-do#foster-care", Icon: HhIconFoster },
  { title: "Homeless Services", href: "/what-we-do#homeless-services", Icon: HhIconHome },
  { title: "School Mentoring", href: "/programs#school-mentoring", Icon: HhIconGrad },
  { title: "Furnish a Future", href: "/programs/furnish-a-future", Icon: HhIconSofa },
] as const;

export function HhHomePage({ flyers }: { flyers: MonthlyFlyer[] }) {
  return (
    <div className="hh-home">
      <nav className="hh-nav" aria-label="Primary">
        <div className="hh-container hh-nav-inner">
          <div className="hh-nav-links">
            <Link href="/">Home</Link>
            <Link href="/who-we-are">Who We Are</Link>
            <Link href="/what-we-do">What We Do</Link>
            <Link href="/get-involved">Get Involved</Link>
            <Link href="/get-help">Need Help?</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
          <Link href={donateFormUrl} className="hh-donate">
            Give / Donate
          </Link>
        </div>
      </nav>

      <section className="hh-hero">
        <div className="hh-container hh-hero-content">
          <div className="hh-hero-grid">
            <div className="hh-logo-area">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="hh-main-logo"
                src="/images/helping-hands-large-logo.png"
                alt="Helping Hands Community Service Group"
                width={2172}
                height={724}
              />
            </div>
            <div className="hh-hero-message">
              <h1>We Bring Lincoln County</h1>
              <span className="hh-script">Together</span>
              <p>
                Connecting people, resources and opportunities to meet the needs of our
                neighbors.
              </p>
            </div>
          </div>
          <div className="hh-hero-buttons">
            <Link href="/get-involved" className="hh-button">
              <HhIconUsers />
              Get Involved
            </Link>
            <Link href="/get-help" className="hh-button hh-button-white">
              <HhIconHeart />
              Need Help?
            </Link>
          </div>
        </div>
        <HhHeroWave />
      </section>

      <div className="hh-container">
        <div className="hh-categories">
          {homeNavCards.map((card, index) => {
            const Icon = categoryIcons[index];
            return (
              <Link key={card.href} href={card.href} className="hh-category">
                <Icon />
                <h2>{card.title}</h2>
                <p>{card.description}</p>
                <span className="hh-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            );
          })}
        </div>

        <div className="hh-community">
          <aside className="hh-panel hh-meeting">
            <div className="hh-panel-heading">
              <HhIconCalendar />
              <h2>Monthly Meeting</h2>
            </div>
            <p className="hh-script">Come Join Us!</p>
            <p className="hh-meeting-detail">
              <HhIconCalendar />
              <span>First Monday of Every Month at 10:30 a.m.</span>
            </p>
            <p className="hh-meeting-detail">
              <HhIconMapPin />
              <span>{church.name} Chapel</span>
            </p>
          </aside>

          <div className="hh-flyers-panel">
            <div className="hh-flyers-heading">
              <div className="hh-panel-heading" style={{ marginBottom: 0 }}>
                <HhIconCalendar />
                <h2>This Month at Helping Hands</h2>
              </div>
              <Link href="/get-involved#calendar" className="hh-calendar-link">
                View Calendar →
              </Link>
            </div>
            <div className="hh-flyer-grid">
              {flyers.map((flyer) => (
                <Link key={flyer.image} href={flyer.href} className="hh-flyer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={flyer.image} alt={flyer.title} />
                </Link>
              ))}
            </div>
          </div>

          <aside className="hh-panel hh-newsletter">
            <div className="hh-panel-heading">
              <HhIconFile />
              <h2>The Hand Up Newsletter</h2>
            </div>
            <p>Community news, updates and opportunities to serve.</p>
            <a href={handUpLatest.href} className="hh-button" target="_blank" rel="noopener noreferrer">
              Read the Latest Issue →
            </a>
          </aside>
        </div>

        <div className="hh-programs">
          <div className="hh-programs-intro">
            <h2>Our Programs &amp; Services</h2>
            <p>
              Practical support, resources and opportunities that strengthen individuals,
              families and our community.
            </p>
          </div>
          <div className="hh-program-grid">
            {programs.map(({ title, href, Icon }) => (
              <Link key={href} href={href} className="hh-program">
                <Icon />
                <h3>{title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <HhInteriorV2Footer />
    </div>
  );
}