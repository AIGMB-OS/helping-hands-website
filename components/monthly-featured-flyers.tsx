import { getActiveMonthlyFlyers } from "@/lib/monthly-flyers-active";
import Link from "next/link";

export async function MonthlyFeaturedFlyers() {
  const flyers = await getActiveMonthlyFlyers();
  if (flyers.length === 0) return null;

  return (
    <section id="monthly-flyers" className="scroll-mt-28 space-y-4">
      <h2 className="section-title">This month&apos;s featured events</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {flyers.map((flyer) => (
          <li key={`${flyer.title}-${flyer.image}`}>
            <Link
              href={flyer.href}
              className="group block overflow-hidden rounded-lg border border-border bg-card shadow-sm transition hover:border-pine/40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={flyer.image}
                alt={flyer.title}
                className="aspect-[3/4] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <span className="block px-3 py-2 text-sm font-semibold group-hover:text-pine">
                {flyer.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}