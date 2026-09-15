"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Direction = "up" | "left" | "right" | "none";

/**
 * Fades and slides its children into view once, the way the original site
 * animates sections as they enter the viewport.
 *
 * Deliberately built on plain CSS plus an IntersectionObserver rather than a
 * motion library:
 *
 * - The server renders the element fully visible. The hidden state is only
 *   applied by script, so content is never invisible to a crawler and never
 *   gets stuck hidden if JavaScript fails or hydration errors.
 * - Elements already past the viewport on load are revealed immediately,
 *   which viewport-triggered animation helpers tend to get wrong on
 *   deep-linked or fast-scrolled pages.
 * - Users who prefer reduced motion never get the hidden state at all.
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className,
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    // Content already on screen at mount stays visible: fading in what the
    // visitor is already looking at reads as a flicker, and it would leave the
    // element transparent for the first frames after load.
    const rect = node.getBoundingClientRect();
    const alreadyVisible =
      rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible || typeof IntersectionObserver === "undefined") {
      node.dataset.reveal = "visible";
      return;
    }

    // Hide only now that we know scripting works and motion is welcome.
    node.dataset.reveal = "hidden";
    node.style.transitionDelay = `${delay}s`;

    const reveal = () => {
      node.dataset.reveal = "visible";
    };

    // Any intersection at all reveals the element. A ratio threshold would
    // never fire for items taller than the viewport, which the galleries have.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className} data-reveal-direction={direction}>
      {children}
    </div>
  );
}
