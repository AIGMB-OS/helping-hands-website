"use client";

import type { MonthlyFlyer } from "@/lib/monthly-flyers";
import { useState, type FormEvent } from "react";

type SlotState = {
  title: string;
  href: string;
  displayStart: string;
  displayEnd: string;
  existingImage: string;
};

const emptySlot = (): SlotState => ({
  title: "",
  href: "",
  displayStart: "",
  displayEnd: "",
  existingImage: "",
});

function slotsFromFlyers(flyers: MonthlyFlyer[]): SlotState[] {
  const next = [emptySlot(), emptySlot(), emptySlot(), emptySlot()];
  flyers.slice(0, 4).forEach((f, i) => {
    next[i] = {
      title: f.title,
      href: f.href,
      displayStart: f.displayStart,
      displayEnd: f.displayEnd,
      existingImage: f.image,
    };
  });
  return next;
}

export function LocalMonthlyFlyersForm({ initialFlyers }: { initialFlyers: MonthlyFlyer[] }) {
  const [slots, setSlots] = useState<SlotState[]>(() => slotsFromFlyers(initialFlyers));
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function updateSlot(index: number, patch: Partial<SlotState>) {
    setSlots((prev) => prev.map((s, i) => (i === index ? { ...s, ...patch } : s)));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    setError(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    slots.forEach((slot, i) => {
      formData.set(`flyer${i}_title`, slot.title);
      formData.set(`flyer${i}_href`, slot.href);
      formData.set(`flyer${i}_displayStart`, slot.displayStart);
      formData.set(`flyer${i}_displayEnd`, slot.displayEnd);
      formData.set(`flyer${i}_existingImage`, slot.existingImage);
    });

    try {
      const res = await fetch("/api/local/monthly-flyers", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; flyers?: MonthlyFlyer[] };
      if (!res.ok) throw new Error(data.error ?? "Save failed.");
      setStatus(`Saved ${data.flyers?.length ?? 0} flyer(s).`);
      if (data.flyers) setSlots(slotsFromFlyers(data.flyers));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function clearAll() {
    setSaving(true);
    setError(null);
    setStatus(null);
    const formData = new FormData();
    try {
      const res = await fetch("/api/local/monthly-flyers", { method: "POST", body: formData });
      const data = (await res.json()) as { ok?: boolean; error?: string; flyers?: MonthlyFlyer[] };
      if (!res.ok) throw new Error(data.error ?? "Clear failed.");
      setStatus("All flyers cleared.");
      setSlots(slotsFromFlyers(data.flyers ?? []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Clear failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {slots.map((slot, index) => (
        <fieldset
          key={index}
          className="space-y-4 rounded-xl border border-border bg-card p-5"
        >
          <legend className="px-1 text-lg font-semibold">Flyer {index + 1}</legend>
          <p className="text-sm text-muted-foreground">
            Leave every field blank to omit this slot. A complete slot needs title, link, dates,
            and an image (upload a new file or keep the current image).
          </p>
          <label className="block space-y-1 text-sm">
            <span className="font-semibold">Title</span>
            <input
              type="text"
              value={slot.title}
              onChange={(ev) => updateSlot(index, { title: ev.target.value })}
              className="w-full rounded-md border border-border px-3 py-2"
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="font-semibold">Destination link</span>
            <input
              type="url"
              value={slot.href}
              onChange={(ev) => updateSlot(index, { href: ev.target.value })}
              className="w-full rounded-md border border-border px-3 py-2"
              placeholder="https://"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1 text-sm">
              <span className="font-semibold">Display start</span>
              <input
                type="date"
                value={slot.displayStart}
                onChange={(ev) => updateSlot(index, { displayStart: ev.target.value })}
                className="w-full rounded-md border border-border px-3 py-2"
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="font-semibold">Display end</span>
              <input
                type="date"
                value={slot.displayEnd}
                onChange={(ev) => updateSlot(index, { displayEnd: ev.target.value })}
                className="w-full rounded-md border border-border px-3 py-2"
              />
            </label>
          </div>
          {slot.existingImage ? (
            <div className="space-y-2">
              <p className="text-sm font-semibold">Current image</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slot.existingImage}
                alt=""
                className="max-h-40 rounded-md border border-border object-contain"
              />
              <p className="text-xs text-muted-foreground">{slot.existingImage}</p>
            </div>
          ) : null}
          <label className="block space-y-1 text-sm">
            <span className="font-semibold">Image file</span>
            <input
              type="file"
              name={`flyer${index}_image`}
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="w-full text-sm"
            />
          </label>
        </fieldset>
      ))}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="btn btn-primary min-h-11 px-6 disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save flyers"}
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={clearAll}
          className="btn btn-secondary min-h-11 px-6 disabled:opacity-60"
        >
          Clear all
        </button>
      </div>

      {status ? <p className="text-sm font-semibold text-pine">{status}</p> : null}
      {error ? <p className="text-sm font-semibold text-destructive">{error}</p> : null}
    </form>
  );
}