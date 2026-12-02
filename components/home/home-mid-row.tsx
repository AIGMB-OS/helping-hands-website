import { church, handUpLatest } from "@/lib/facts";
import { getActiveMonthlyFlyers } from "@/lib/monthly-flyers-active";
import { Calendar, FileText, MapPin } from "lucide-react";
import Link from "next/link";

export async function HomeMidRow() {
  const flyers = await getActiveMonthlyFlyers();

  return (
    <section aria-labelledby="home-mid-heading" className="home-mid-row">
      <h2 id="home-mid-heading" className="sr-only">
        Meeting, flyers, and newsletter
      </h2>
      <div className="home-mid-wrap">
        <div className="home-mid-grid">
          <aside className="home-panel home-panel-tint">
            <h3 className="home-panel-title">
              <Calendar className="home-panel-icon" aria-hidden="true" />
              Monthly Meeting
            </h3>
            <p className="font-script home-come-join">Come Join Us!</p>
            <ul className="home-meeting-details">
              <li>
                <Calendar className="home-detail-icon" aria-hidden="true" />
                First Monday of Every Month at 10:30 a.m.
              </li>
              <li>
                <MapPin className="home-detail-icon" aria-hidden="true" />
                {church.name} Chapel
              </li>
            </ul>
          </aside>

          <div className="home-flyers-col">
            <div className="home-flyers-head">
              <h3 className="home-flyers-title">
                <Calendar className="home-panel-icon" aria-hidden="true" />
                This Month at Helping Hands
              </h3>
              <Link href="/get-involved#calendar" className="home-view-calendar">
                View Calendar →
              </Link>
            </div>
            {flyers.length > 0 ? (
              <ul className="home-flyers-row">
                {flyers.map((flyer) => (
                  <li key={flyer.image}>
                    <Link href={flyer.href} className="home-flyer-thumb">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={flyer.image} alt={flyer.title} className="home-flyer-img" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <aside className="home-panel home-panel-tint">
            <h3 className="home-panel-title">
              <FileText className="home-panel-icon" aria-hidden="true" />
              The Hand Up Newsletter
            </h3>
            <p className="home-handup-text">
              Community news, updates and opportunities to serve.
            </p>
            <Link href={handUpLatest.href} className="home-handup-btn">
              Read the Latest Issue →
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}