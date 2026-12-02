import { HhHomePage } from "@/components/home/hh-home-page";
import { getActiveMonthlyFlyers } from "@/lib/monthly-flyers-active";
import { introParagraphOne, orgFullName } from "@/lib/facts";
import type { Metadata } from "next";
import "./hh-home-exact.css";

export const metadata: Metadata = {
  title: orgFullName,
  description: introParagraphOne,
};

export const instant = false;

export default async function HomePage() {
  const flyers = await getActiveMonthlyFlyers();
  return <HhHomePage flyers={flyers} />;
}