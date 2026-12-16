"use client";

import { type CSSProperties, type RefObject, useLayoutEffect, useState } from "react";

export type AnchorTops = Record<string, number>;

/**
 * Measures where each selector's element starts, relative to `containerRef`
 * (a margin sidebar). Sidebar notes use this to sit beside "their" section
 * instead of at fixed pixel heights, so they stay aligned when sections grow
 * or shrink. Re-measures on resize, font load and any section size change.
 */
export function useAnchorTops(
  containerRef: RefObject<HTMLElement | null>,
  selectors: readonly string[],
): AnchorTops {
  const [tops, setTops] = useState<AnchorTops>({});

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const base = container.getBoundingClientRect().top;
      const next: AnchorTops = {};
      for (const selector of selectors) {
        const el = document.querySelector(selector);
        if (el) next[selector] = Math.round(el.getBoundingClientRect().top - base);
      }
      setTops((prev) =>
        selectors.every((s) => prev[s] === next[s]) ? prev : next,
      );
    };

    measure();

    const observer = new ResizeObserver(measure);
    if (container.parentElement) observer.observe(container.parentElement);
    for (const selector of selectors) {
      const el = document.querySelector(selector);
      if (el) observer.observe(el);
    }
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [containerRef, selectors]);

  return tops;
}

/** Style placing an item `offset` px below an anchor; hidden until measured. */
export function anchorAt(
  tops: AnchorTops,
  selector: string,
  offset: number,
): CSSProperties {
  const base = tops[selector];
  return base === undefined
    ? { top: 0, visibility: "hidden" }
    : { top: `${base + offset}px` };
}
