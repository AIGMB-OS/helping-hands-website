import type { MonthlyFlyer } from "@/lib/monthly-flyers";
import {
  localFlyerToolsAllowed,
  readMonthlyFlyersFile,
  saveFlyerImage,
  writeMonthlyFlyersFile,
} from "@/lib/monthly-flyers-fs";
import { NextResponse } from "next/server";

function notAvailable() {
  return NextResponse.json({ error: "Local flyer tools are not available." }, { status: 404 });
}

export async function GET() {
  if (!localFlyerToolsAllowed()) return notAvailable();
  const flyers = await readMonthlyFlyersFile();
  return NextResponse.json({ flyers });
}

type SlotInput = {
  title: string;
  href: string;
  displayStart: string;
  displayEnd: string;
  existingImage?: string;
  imageFile?: File | null;
};

async function parseSlots(formData: FormData): Promise<SlotInput[]> {
  const slots: SlotInput[] = [];
  for (let i = 0; i < 4; i++) {
    const title = String(formData.get(`flyer${i}_title`) ?? "").trim();
    const href = String(formData.get(`flyer${i}_href`) ?? "").trim();
    const displayStart = String(formData.get(`flyer${i}_displayStart`) ?? "").trim();
    const displayEnd = String(formData.get(`flyer${i}_displayEnd`) ?? "").trim();
    const existingImage = String(formData.get(`flyer${i}_existingImage`) ?? "").trim();
    const imageFile = formData.get(`flyer${i}_image`);
    const file = imageFile instanceof File && imageFile.size > 0 ? imageFile : null;

    const hasAny = title || href || displayStart || displayEnd || existingImage || file;
    if (!hasAny) continue;

    slots.push({
      title,
      href,
      displayStart,
      displayEnd,
      existingImage: existingImage || undefined,
      imageFile: file,
    });
  }
  return slots;
}

function validateSlot(slot: SlotInput, index: number): string | null {
  if (!slot.title) return `Flyer ${index + 1}: title is required.`;
  if (!slot.href) return `Flyer ${index + 1}: destination link is required.`;
  if (!slot.displayStart || !slot.displayEnd) {
    return `Flyer ${index + 1}: display start and end dates are required.`;
  }
  if (!slot.imageFile && !slot.existingImage) {
    return `Flyer ${index + 1}: image file is required.`;
  }
  if (slot.existingImage && !slot.existingImage.startsWith("/content/flyers/")) {
    return `Flyer ${index + 1}: invalid image path.`;
  }
  return null;
}

export async function POST(request: Request) {
  if (!localFlyerToolsAllowed()) return notAvailable();

  const formData = await request.formData();
  const slots = await parseSlots(formData);

  const flyers: MonthlyFlyer[] = [];
  for (let i = 0; i < slots.length; i++) {
    const slot = slots[i];
    const err = validateSlot(slot, i);
    if (err) {
      return NextResponse.json({ error: err }, { status: 400 });
    }

    let image = slot.existingImage ?? "";
    if (slot.imageFile) {
      image = await saveFlyerImage(slot.imageFile, slot.title);
    }

    flyers.push({
      title: slot.title,
      href: slot.href,
      displayStart: slot.displayStart,
      displayEnd: slot.displayEnd,
      image,
    });
  }

  if (flyers.length > 4) {
    return NextResponse.json({ error: "At most four flyers are allowed." }, { status: 400 });
  }

  await writeMonthlyFlyersFile(flyers);
  return NextResponse.json({ ok: true, flyers });
}