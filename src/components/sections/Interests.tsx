"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { personalInterests } from "@/data/skills";

const INTEREST_NOTES: Record<string, string> = {
  Technology: "curious how things work.",
  Entrepreneurship: "zero-to-one mindset.",
  "Building products": "2 AM ideas → real apps.",
  "Fitness and strength training": "discipline outside the terminal.",
  "Cricket and sports": "weekend matches & match energy.",
  "Creative design": "obsessing over tiny details.",
};

export function Interests() {
  const [hoveredInterest, setHoveredInterest] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <div className="band" aria-hidden="true" />
      <section aria-label="Personal Interests" className="sec">
        <header className="sec-head wide-line">
          <h2>human side</h2>
          <span className="sec-meta">07 / off the keyboard</span>
        </header>

        <div className="sec-body">
          <Reveal>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {personalInterests.map((interest) => {
                const isHovered = hoveredInterest === interest;
                const note = INTEREST_NOTES[interest];

                return (
                  <div
                    key={interest}
                    className="relative"
                    onMouseEnter={() => setHoveredInterest(interest)}
                    onMouseLeave={() => setHoveredInterest(null)}
                  >
                    <button
                      type="button"
                      onFocus={() => setHoveredInterest(interest)}
                      onBlur={() => setHoveredInterest(null)}
                      className="flex h-full min-h-[40px] w-full items-center justify-center rounded-lg border border-[var(--edge)] bg-[var(--card)]/70 px-2.5 py-2 text-center sm:min-h-0 sm:px-3 text-[12.5px] font-medium text-[var(--fg-2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-2)] hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] focus-visible:border-[var(--fg)] focus-visible:bg-[var(--fg)] focus-visible:text-[var(--bg)]"
                    >
                      <span className="leading-tight text-balance sm:truncate">{interest}</span>
                    </button>

                    <AnimatePresence>
                      {isHovered && note && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 4, scale: 0.97 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 2, scale: 0.97 }
                          }
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 rounded-[8px] border border-[var(--line-2)] bg-[var(--bg)] px-2.5 py-1 font-hand text-[12.5px] whitespace-nowrap text-[var(--fg)] shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
                        >
                          {note}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
