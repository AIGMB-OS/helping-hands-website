import { readMonthlyFlyersFile } from "@/lib/monthly-flyers-fs";
import type { MonthlyFlyer } from "@/lib/monthly-flyers";
import { connection } from "next/server";

function parseDay(iso: string) {
  return new Date(`${iso}T12:00:00`);
}

function isActive(flyer: MonthlyFlyer, now: Date) {
  const start = parseDay(flyer.displayStart);
  const end = parseDay(flyer.displayEnd);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return today >= start && today <= end;
}

export async function getActiveMonthlyFlyers(limit = 4, now?: Date) {
  await connection();
  const asOf = now ?? new Date();
  const flyers = await readMonthlyFlyersFile();
  return flyers
    .filter((f) => f.title && f.image && f.href && f.displayStart && f.displayEnd)
    .filter((f) => isActive(f, asOf))
    .slice(0, limit);
}