"use client";

import { useEffect, useState, type ReactNode } from "react";
import { reviews } from "@/lib/reviews";
import { hostedEvents } from "@/lib/events";

const ROTATE_MS = 8000;

/**
 * One quote at a time from people who were in the room, crossfading slowly.
 * Rotation pauses on hover or focus and never runs under reduced motion.
 */
export function Reviews() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || reviews.length < 2) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % reviews.length), ROTATE_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, reducedMotion]);

  if (reviews.length === 0) return null;
  const eventTitle = (slug: string) => hostedEvents.find((e) => e.slug === slug)?.title;

  return (
    <section id="reviews" className="reviews">
      <div className="wrap">
        <div className="eyebrow">In their words</div>
        <div
          className="review-stage"
          aria-roledescription="carousel"
          aria-label="What people said"
          aria-live={paused || reducedMotion ? "polite" : "off"}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {reviews.map((r, i) => {
            const about = eventTitle(r.event);
            return (
              <figure
                key={r.href}
                className={`review${i === active ? " is-active" : ""}`}
                aria-hidden={i !== active}
              >
                <blockquote>
                  <p>
                    <QuoteText text={r.quote} tabIndex={i === active ? undefined : -1} />
                  </p>
                </blockquote>
                <figcaption>
                  <b>{r.name}</b>
                  <span>
                    {r.role}
                    {about && r.showEvent !== false && <> · {about}</>}
                  </span>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={i === active ? 0 : -1}
                  >
                    Read on {r.source} ↗
                  </a>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {reviews.length > 1 && (
          <div className="review-picker" role="group" aria-label="Choose a quote">
            {reviews.map((r, i) => (
              <button
                key={r.href}
                type="button"
                className="review-avatar"
                aria-label={`Quote from ${r.name}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                {initials(r.name)}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/** Renders a quote, turning `[label](https://…)` into links. */
function QuoteText({ text, tabIndex }: { text: string; tabIndex?: number }) {
  const nodes: ReactNode[] = [];
  const quoteLink = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(quoteLink)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    nodes.push(
      <a
        key={index}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={tabIndex}
      >
        {match[1]}
      </a>
    );
    last = index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
