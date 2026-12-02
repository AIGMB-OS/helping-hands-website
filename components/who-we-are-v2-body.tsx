"use client";

import {
  HhInteriorV2ArrowIcon,
  HhInteriorV2CalendarIcon,
  HhInteriorV2ChurchIcon,
  HhInteriorV2GradIcon,
  HhInteriorV2HeartIcon,
  HhInteriorV2MapPinIcon,
  HhInteriorV2UsersIcon,
} from "@/components/who-we-are-v2-icons";
import { donateFormUrl } from "@/lib/facts";
import Link from "next/link";

export function WhoWeAreV2Body() {
  return (
    <>
      <section className="hh-interior-v2-intro">
        <div className="hh-interior-v2-wrap hh-interior-v2-intro-grid">
          <div>
            <p className="hh-interior-v2-eyebrow">Neighbors Helping Neighbors</p>
            <h2>We Bring Lincoln County Together</h2>
            <div className="hh-interior-v2-intro-copy">
              <p>
                Helping Hands Community Service Group is an independent charitable organization
                bringing together compassionate volunteers, local organizations and community
                partners to meet the needs of our neighbors.
              </p>
              <p>
                We work together to find meaningful solutions to the challenges facing our local
                community, connecting people, resources and opportunities to serve throughout
                Lincoln County.
              </p>
              <p>
                Through longstanding relationships with Lincoln County Schools, Christian
                Ministries, domestic abuse and homeless shelters, local churches and community
                agencies, Helping Hands works to address the real needs of our neighbors.
              </p>
            </div>
            <Link href="/what-we-do" className="hh-interior-v2-btn">
              Explore What We Do
              <HhInteriorV2ArrowIcon />
            </Link>
          </div>

          <aside className="hh-interior-v2-meeting" id="meeting">
            <div className="hh-interior-v2-meeting-head">
              <HhInteriorV2CalendarIcon />
              <h2>Monthly Meeting</h2>
            </div>
            <p className="hh-interior-v2-meeting-script">Come Join Us!</p>
            <p className="hh-interior-v2-meeting-intro">
              Connect with Helping Hands and learn more about opportunities to serve our community.
            </p>
            <p className="hh-interior-v2-meeting-row">
              <HhInteriorV2CalendarIcon />
              <span>First Monday of Every Month | 10:30 a.m.</span>
            </p>
            <div className="hh-interior-v2-meeting-row hh-interior-v2-meeting-location">
              <HhInteriorV2MapPinIcon />
              <span>
                Denver United Methodist Church Chapel
                <br />
                3910 N. Hwy 16 Business, Denver, NC 28037
              </span>
            </div>
            <Link href="/get-involved#calendar" className="hh-interior-v2-btn">
              View Community Calendar
            </Link>
          </aside>
        </div>
      </section>

      <section className="hh-interior-v2-history">
        <div className="hh-interior-v2-wrap">
          <p className="hh-interior-v2-eyebrow">Our History</p>
          <h2>
            Rooted in Service.
            <br />
            Growing Through Community.
          </h2>
          <div>
            <p>
              Helping Hands began as an outreach ministry at Denver United Methodist Church,
              bringing together volunteers dedicated to serving others in and around Lincoln County.
            </p>
            <p>
              Today, Helping Hands Community Service Group operates as an independent 501(c)(3)
              charitable organization, continuing to collaborate with Denver United Methodist Church
              and many other churches, organizations and community partners. Our longstanding
              community relationships help us identify local needs and connect volunteers with
              meaningful opportunities to make a difference.
            </p>
          </div>
        </div>
      </section>

      <section className="hh-interior-v2-connections">
        <div className="hh-interior-v2-wrap">
          <p className="hh-interior-v2-eyebrow">Working Together</p>
          <h2>Our Community Connections</h2>
          <p className="hh-interior-v2-connections-lede">
            Through long-term relationships, we connect people, resources, and opportunities across
            Lincoln County.
          </p>
          <div className="hh-interior-v2-connections-grid">
            <article className="hh-interior-v2-connection-card">
              <HhInteriorV2GradIcon />
              <h3>
                Lincoln County
                <br />
                Schools
              </h3>
            </article>
            <article className="hh-interior-v2-connection-card">
              <HhInteriorV2UsersIcon large />
              <h3>
                Christian
                <br />
                Ministries
              </h3>
            </article>
            <article className="hh-interior-v2-connection-card">
              <HhInteriorV2ChurchIcon />
              <h3>
                Local
                <br />
                Churches
              </h3>
            </article>
            <article className="hh-interior-v2-connection-card">
              <HhInteriorV2HeartIcon />
              <h3>
                Shelters &amp;
                <br />
                Community Agencies
              </h3>
            </article>
          </div>
        </div>
      </section>

      <section className="hh-interior-v2-cta">
        <div className="hh-interior-v2-wrap hh-interior-v2-cta-inner">
          <div>
            <h2>Be Part of Helping Hands</h2>
            <p>Discover meaningful ways to serve your neighbors and support your community.</p>
          </div>
          <div className="hh-interior-v2-cta-actions">
            <Link href="/get-involved" className="hh-interior-v2-btn hh-interior-v2-btn-white">
              <HhInteriorV2UsersIcon />
              Get Involved
            </Link>
            <Link href={donateFormUrl} className="hh-interior-v2-btn hh-interior-v2-btn-outline">
              <HhInteriorV2HeartIcon filled />
              Give / Donate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}