"use client";

import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view. Only sections that start
 * below the fold are hidden, so nothing already on screen flickers, and
 * nothing is hidden at all without JS or under reduced motion.
 */
export function ScrollReveal({ selector = "main > section" }: { selector?: string }) {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    for (const el of targets) {
      el.classList.add("reveal");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [selector]);

  return null;
}
