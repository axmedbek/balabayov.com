"use client";

import { useEffect, useRef } from "react";

import { site } from "@/content/site";

/** How far the two name lines drift apart, as a share of the viewport width. */
const DRIFT_RATIO = 0.2;

/** Scroll distance, in pixels, over which the drift completes. */
const DRIFT_OVER = 900;

/**
 * Full-height hero: the given name and surname stack on two lines, with the
 * craft description tucked to the right of the first line on wide screens and
 * dropped below the name on phones.
 *
 * As the visitor scrolls, the two lines drift apart horizontally — the given
 * name to the left, the surname to the right — reproducing the parallax of the
 * original site.
 *
 * Driven by a plain scroll listener rather than a motion library: the offset
 * has to stay correct across resizes, and the server-rendered markup must be
 * fully visible and unshifted before any script runs.
 */
export function HomeHero() {
  const firstLineRef = useRef<HTMLDivElement>(null);
  const lastLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const first = firstLineRef.current;
    const last = lastLineRef.current;
    if (!first || !last) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    let frame = 0;

    const apply = () => {
      frame = 0;
      const travelled = Math.min(Math.max(window.scrollY, 0), DRIFT_OVER);
      const offset = (travelled / DRIFT_OVER) * window.innerWidth * DRIFT_RATIO;
      first.style.transform = `translate3d(${-offset}px, 0, 0)`;
      last.style.transform = `translate3d(${offset}px, 0, 0)`;
    };

    // Coalesce scroll events into a single write per frame.
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      first.style.transform = "";
      last.style.transform = "";
    };
  }, []);

  return (
    <section className="flex h-[400px] w-full flex-col justify-center overflow-hidden md:h-[500px] xl:h-[90vh] xl:pt-0">
      <div className="flex w-full items-end gap-[100px] xl:gap-[135px]">
        <div ref={firstLineRef} className="will-change-transform">
          {/*
            One heading carries the full name so search engines read
            "Balabəy Balabəyov" as a single title; the surname is shown on its
            own line below and hidden from assistive tech there.
          */}
          <h1 className="type-hero text-ink">
            {site.heroFirstName}
            <span className="sr-only"> {site.heroLastName}</span>
          </h1>
        </div>

        <div className="hidden flex-1 pb-4 md:block xl:w-[300px] xl:flex-none xl:pb-[30px]">
          <p className="type-nav text-center text-ink">
            {site.heroTaglineAz[0]}
          </p>
          <p className="type-nav text-center text-ink">
            {site.heroTaglineAz[1]}
          </p>
        </div>
      </div>

      <div className="flex w-full justify-start md:justify-end">
        <div ref={lastLineRef} className="will-change-transform">
          <p aria-hidden className="type-hero text-ink">
            {site.heroLastName}
          </p>
        </div>
      </div>

      {/* Phone-only tagline, below the name */}
      <div className="flex w-full justify-center px-0 pt-6 pb-4 md:hidden">
        <div>
          <p className="type-nav text-center text-ink">
            {site.heroTaglineEn[0]}
          </p>
          <p className="type-nav text-center text-ink">
            {site.heroTaglineEn[1]}
          </p>
        </div>
      </div>
    </section>
  );
}
