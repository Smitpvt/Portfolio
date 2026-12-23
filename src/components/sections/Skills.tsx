"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { TechIcon } from "@/components/sections/ToolkitIcons";
import { skillCategories } from "@/data/skills";

type FilterId = "all" | string;

interface PhraseParts {
  before: string;
  accent: string;
  after: string;
}

const INTRO_PHRASES: readonly PhraseParts[] = [
  { before: "I turn ", accent: "ideas", after: " into working software." },
  {
    before: "From frontend experiences to ",
    accent: "backend",
    after: " systems.",
  },
  {
    before: "Building products that solve ",
    accent: "real",
    after: " problems.",
  },
  { before: "Experimenting, learning and ", accent: "shipping", after: "." },
  {
    before: "Every great product starts with an ",
    accent: "idea",
    after: ".",
  },
];

function getFullText(phrase: PhraseParts) {
  return phrase.before + phrase.accent + phrase.after;
}

function renderTypedPhrase(phrase: PhraseParts, visibleChars: number) {
  const full = getFullText(phrase);
  const clipped = full.slice(0, visibleChars);
  const beforeLen = phrase.before.length;
  const accentEnd = beforeLen + phrase.accent.length;

  const beforePart = clipped.slice(0, Math.min(visibleChars, beforeLen));
  const accentPart =
    visibleChars > beforeLen
      ? clipped.slice(beforeLen, Math.min(visibleChars, accentEnd))
      : "";
  const afterPart = visibleChars > accentEnd ? clipped.slice(accentEnd) : "";

  return (
    <>
      <span>{beforePart}</span>
      {accentPart && (
        <span className="text-emerald-600 dark:text-emerald-400">
          {accentPart}
        </span>
      )}
      <span>{afterPart}</span>
    </>
  );
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(
    getFullText(INTRO_PHRASES[0]).length,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentPhrase = INTRO_PHRASES[phraseIndex];
    const fullLength = getFullText(currentPhrase).length;

    let delay = isDeleting ? 24 : 44;

    if (!isDeleting && charCount === fullLength) {
      delay = 1500;
    } else if (isDeleting && charCount === 0) {
      delay = 120;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < fullLength) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === fullLength) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % INTRO_PHRASES.length);
        setCharCount(1);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex, prefersReducedMotion]);

  const activeCategory = useMemo(
    () => skillCategories.find((c) => c.id === activeFilter),
    [activeFilter],
  );

  const visibleItems = useMemo(() => {
    if (activeFilter === "all") {
      return skillCategories.flatMap((cat) =>
        cat.items.map((item) => ({
          name: item,
          categoryId: cat.id,
        })),
      );
    }
    return (activeCategory?.items ?? []).map((item) => ({
      name: item,
      categoryId: activeCategory?.id ?? "",
    }));
  }, [activeFilter, activeCategory]);

  return (
    <>
      <div className="band" aria-hidden="true" />
      <section id="skills" className="sec">
        <header className="sec-head wide-line">
          <h2>What I Build With</h2>
          <span className="sec-meta">02 / technologies</span>
        </header>

        <div className="sec-body">
          {/* Fixed-height Typewriter Intro */}
          <Reveal>
            <div className="mb-3 flex min-h-[2.6rem] items-center sm:mb-5 sm:min-h-[1.75rem]">
              <p
                aria-live="polite"
                className="text-left text-[14.5px] leading-snug font-semibold tracking-[-0.01em] text-[var(--fg)] sm:text-[17px]"
              >
                {prefersReducedMotion ? (
                  renderTypedPhrase(
                    INTRO_PHRASES[0],
                    getFullText(INTRO_PHRASES[0]).length,
                  )
                ) : (
                  <>
                    {renderTypedPhrase(INTRO_PHRASES[phraseIndex], charCount)}
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2.5px] animate-pulse bg-[var(--fg)]"
                    />
                  </>
                )}
              </p>
            </div>
          </Reveal>

          {/* Balanced Category Filter Layout */}
          <Reveal delay={0.04} y={8}>
            <div
              role="tablist"
              aria-label="Filter technologies by category"
              className="mb-4 border-b border-dashed border-[var(--line)] pb-4 sm:mb-6 sm:pb-5"
            >
              <div className="no-scrollbar -mx-[var(--pad)] flex gap-1.5 overflow-x-auto px-[var(--pad)] sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-2 sm:overflow-visible sm:px-0">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === "all"}
                  onClick={() => setActiveFilter("all")}
                  className={`inline-flex shrink-0 items-center justify-center rounded-lg border px-3 py-1.5 text-center text-[12.5px] whitespace-nowrap transition-colors duration-200 sm:py-2 ${
                    activeFilter === "all"
                      ? "border-[var(--fg)] bg-[var(--fg)] font-medium text-[var(--bg)]"
                      : "border-[var(--edge)] bg-transparent text-[var(--fg-2)] hover:border-[var(--line-2)] hover:bg-[var(--card)]/70 hover:text-[var(--fg)]"
                  }`}
                >
                  All
                </button>

                {skillCategories.map((cat) => {
                  const isActive = activeFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(cat.id)}
                      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-center text-[12.5px] whitespace-nowrap transition-colors duration-200 sm:py-2 ${
                        isActive
                          ? "border-[var(--fg)] bg-[var(--fg)] font-medium text-[var(--bg)]"
                          : "border-[var(--edge)] bg-transparent text-[var(--fg-2)] hover:border-[var(--line-2)] hover:bg-[var(--card)]/70 hover:text-[var(--fg)]"
                      }`}
                    >
                      <span className="truncate">{cat.label}</span>
                      {cat.isExploring && (
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isActive ? "bg-emerald-400" : "bg-emerald-500/85"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Clean, Left-Aligned Technology Chips */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFilter}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-start gap-1.5 sm:gap-2.5"
            >
              {visibleItems.map((item) => (
                <span
                  key={`${item.categoryId}-${item.name}`}
                  className="group/chip inline-flex h-7 items-center gap-1.5 rounded-md border border-[var(--edge)] bg-[var(--card)]/80 px-2 text-[12px] font-medium sm:h-8 sm:gap-2 sm:rounded-lg sm:px-3 sm:text-[13px] text-[var(--fg-2)] transition-colors duration-150 hover:border-[var(--line-2)] hover:bg-[var(--card)] hover:text-[var(--fg)]"
                >
                  <TechIcon name={item.name} />
                  <span>{item.name}</span>
                </span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
