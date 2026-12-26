"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { EventPhoto } from "@/lib/events";

const MOSAIC_SIZE = 4;

interface EventGalleryProps {
  title: string;
  /** Recap slug, used to link each photo to its shareable page. */
  slug: string;
  photos: EventPhoto[];
  /** Load the cover eagerly when the gallery sits near the top of the page. */
  priority?: boolean;
}

/**
 * Cover photo plus up to three thumbnails; any tile opens a full-screen
 * viewer (native <dialog>, so Esc and focus trapping come for free) that
 * steps through every photo with arrows, keys or a swipe.
 */
export function EventGallery({ title, slug, photos, priority = false }: EventGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const shown = photos.slice(0, MOSAIC_SIZE);
  const hidden = photos.length - shown.length;
  const total = photos.length;

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + total) % total)),
    [total]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  if (total === 0) return null;
  const current = index === null ? null : photos[index];

  return (
    <>
      <div className={`ev-gallery ev-gallery-${shown.length}`}>
        {shown.map((photo, i) => {
          const isLast = i === shown.length - 1;
          return (
            <button
              key={photo.src}
              type="button"
              className={`ph has-img ev-tile${i === 0 ? " is-cover" : ""}`}
              onClick={() => open(i)}
              aria-label={`Open photo ${i + 1} of ${total}: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  i === 0
                    ? "(max-width: 899px) 100vw, 560px"
                    : "(max-width: 899px) 33vw, 180px"
                }
                priority={priority && i === 0}
              />
              {i === 0 && total > 1 && (
                <span className="ev-count">{total} photos</span>
              )}
              {isLast && hidden > 0 && (
                <b className="ev-more" aria-hidden="true">
                  +{hidden}
                </b>
              )}
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="ev-viewer"
        aria-label={`${title} photos`}
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {current && index !== null && (
          <div className="ev-viewer-frame">
            <div className="ev-viewer-img">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" />
            </div>
          </div>
        )}
        {index !== null && (
          <a className="btn primary ev-share" href={`/events/${slug}/${index + 1}`}>
            Post this photo →
          </a>
        )}
        <button type="button" className="ev-viewer-btn ev-close" onClick={close} aria-label="Close photos">
          ×
        </button>
        {total > 1 && (
          <>
            <button type="button" className="ev-viewer-btn ev-prev" onClick={() => step(-1)} aria-label="Previous photo">
              ‹
            </button>
            <button type="button" className="ev-viewer-btn ev-next" onClick={() => step(1)} aria-label="Next photo">
              ›
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
