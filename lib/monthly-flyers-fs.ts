import type { MonthlyFlyer } from "@/lib/monthly-flyers";
import fs from "fs/promises";
import path from "path";

const jsonPath = path.join(process.cwd(), "content/monthly-flyers.json");
const flyersDir = path.join(process.cwd(), "public/content/flyers");

export function localFlyerToolsAllowed() {
  return process.env.NODE_ENV !== "production";
}

export async function ensureFlyersDirectory() {
  await fs.mkdir(flyersDir, { recursive: true });
}

export async function readMonthlyFlyersFile(): Promise<MonthlyFlyer[]> {
  try {
    const raw = await fs.readFile(jsonPath, "utf8");
    const data = JSON.parse(raw) as { flyers?: MonthlyFlyer[] };
    return Array.isArray(data.flyers) ? data.flyers : [];
  } catch {
    return [];
  }
}

export async function writeMonthlyFlyersFile(flyers: MonthlyFlyer[]) {
  await ensureFlyersDirectory();
  const body = `${JSON.stringify({ flyers }, null, 2)}\n`;
  await fs.writeFile(jsonPath, body, "utf8");
}

export async function saveFlyerImage(file: File, baseName: string): Promise<string> {
  await ensureFlyersDirectory();
  const ext = path.extname(file.name).toLowerCase() || ".jpg";
  const safe =
    baseName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48) || "flyer";
  const filename = `${safe}-${Date.now()}${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(flyersDir, filename), bytes);
  return `/content/flyers/${filename}`;
}

export { flyersDir, jsonPath };