"use client";

import { galleryGroupLabels, galleryPhotos } from "@/lib/gallery-photos";
import { useEffect, useMemo, useState, type ReactNode } from "react";

export function PhotoGalleryGrid() {
  const groups = useMemo(() => {
    const map = new Map<string, typeof galleryPhotos>();
    for (const photo of galleryPhotos) {
      const list = map.get(photo.group) ?? [];
      list.push(photo);
      map.set(photo.group, list);
    }
    return [...map.entries()];
  }, []);

  const [selected, setSelected] = useState<(typeof galleryPhotos)[number] | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      {groups.map(([group, photos]) => (
        <section key={group} className="space-y-4 border-t border-border pt-10 first:border-t-0 first:pt-6">
          <h2 className="section-title">{galleryGroupLabels[group] ?? group}</h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <li key={photo.src}>
                <button
                  type="button"
                  className="group block w-full overflow-hidden rounded-lg border border-border text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  onClick={() => setSelected(photo)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="aspect-[4/3] w-full object-cover transition group-hover:opacity-90"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="block px-3 py-2 text-sm font-semibold">{photo.alt}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {selected ? (
        <GalleryLightbox ariaLabel={selected.alt} onClose={() => setSelected(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={selected.src}
            alt={selected.alt}
            className="max-h-[min(75vh,100dvh-8rem)] w-full max-w-full rounded-lg object-contain"
          />
          <p className="text-center text-sm font-semibold text-white">{selected.alt}</p>
          {selected.href ? (
            <a href={selected.href} className="text-center text-sm text-white/90 underline">
              View program
            </a>
          ) : null}
          <button
            type="button"
            className="btn btn-dark mx-auto w-fit min-h-11 px-6"
            onClick={() => setSelected(null)}
          >
            Close
          </button>
        </GalleryLightbox>
      ) : null}
    </>
  );
}

function GalleryLightbox({
  children,
  ariaLabel,
  onClose,
}: {
  children: ReactNode;
  ariaLabel: string;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex w-full max-w-4xl flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}