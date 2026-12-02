import Link from "next/link";

const programs = [
  {
    label: "Foster Care Support",
    href: "/what-we-do#foster-care",
    image: "/images/home/program-foster-care.png",
  },
  {
    label: "Homeless Services",
    href: "/what-we-do#homeless-services",
    image: "/images/home/program-homeless.png",
  },
  {
    label: "School Mentoring",
    href: "/programs#school-mentoring",
    image: "/images/home/program-school-mentoring.png",
  },
  {
    label: "Furnish a Future",
    href: "/programs/furnish-a-future",
    image: "/images/home/program-furnish-a-future.png",
  },
] as const;

export function HomeProgramsRow() {
  return (
    <section aria-labelledby="home-programs-heading" className="home-programs-row">
      <div className="home-programs-wrap">
        <div className="home-programs-grid">
          <div className="home-programs-intro">
            <h2 id="home-programs-heading" className="home-programs-title">
              Our Programs &amp; Services
            </h2>
            <p className="home-programs-lede">
              Practical support, resources and opportunities that strengthen individuals,
              families and our community.
            </p>
          </div>
          <div className="home-programs-divider" aria-hidden="true" />
          <ul className="home-programs-list">
            {programs.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="home-programs-item">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt=""
                    className="home-programs-icon"
                    width={72}
                    height={72}
                  />
                  <span className="home-programs-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}