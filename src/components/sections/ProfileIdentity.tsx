"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Instagram, Linkedin, MapPin, Moon, Sun, Twitter } from "lucide-react";
import { SITE_CONFIG } from "@/lib/utils";

interface IdentitySlide {
  designation: string;
  thought: string;
}

const IDENTITY_SLIDES: IdentitySlide[] = [
  {
    designation: "Full Stack Developer",
    thought: "Most of my best ideas start as a messy note at 2 AM.",
  },
  {
    designation: "Frontend Developer",
    thought: "Clean UI on the outside, solid backend underneath.",
  },
  {
    designation: "Backend Developer",
    thought: "Shipping beats overthinking — every single time.",
  },
  {
    designation: "AI & ML Enthusiast",
    thought: "Still learning, still breaking things in localhost.",
  },
  {
    designation: "Creative Technologist",
    thought: "Good software should feel effortless to use.",
  },
];

const VISITOR_STORAGE_KEY = "sc_anonymous_vid";

export function ProfileIdentity() {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setDark(document.documentElement.classList.contains("dark"));
    };
    syncTheme();
    window.addEventListener("sc-theme-change", syncTheme);
    return () => window.removeEventListener("sc-theme-change", syncTheme);
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    window.dispatchEvent(new Event("sc-theme-change"));
  };

  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [displayCount, setDisplayCount] = useState<number | null>(null);
  const [visitorStatus, setVisitorStatus] = useState<
    "loading" | "ready" | "unconfigured" | "error"
  >("loading");

  const nextSlide = useCallback(() => {
    setIndex((prev) => (prev + 1) % IDENTITY_SLIDES.length);
  }, []);

  // Auto-rotate every 7 seconds, paused while interacting
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused, nextSlide]);

  // Unique visitor tracking via anonymous identifier + backend API
  useEffect(() => {
    let cancelled = false;

    async function registerVisitor() {
      try {
        let anonId = localStorage.getItem(VISITOR_STORAGE_KEY);
        if (!anonId) {
          anonId =
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
          localStorage.setItem(VISITOR_STORAGE_KEY, anonId);
        }

        const res = await fetch("/api/visitors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitorId: anonId }),
        });

        if (!res.ok) {
          if (!cancelled) setVisitorStatus("error");
          return;
        }

        const rawText = await res.text();
        if (!rawText) {
          if (!cancelled) setVisitorStatus("error");
          return;
        }

        const data = JSON.parse(rawText) as {
          configured?: boolean;
          count?: number | null;
        };

        if (cancelled) return;

        if (!data.configured || typeof data.count !== "number") {
          setVisitorStatus("unconfigured");
          return;
        }

        setVisitorCount(data.count);
        setVisitorStatus("ready");
      } catch {
        if (!cancelled) setVisitorStatus("error");
      }
    }

    registerVisitor();
    return () => {
      cancelled = true;
    };
  }, []);

  // Subtle count-up animation when visitorCount loads
  useEffect(() => {
    if (visitorCount === null) return;
    if (prefersReducedMotion || visitorCount <= 1) {
      setDisplayCount(visitorCount);
      return;
    }

    const duration = 450;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.max(1, Math.round(eased * visitorCount)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visitorCount, prefersReducedMotion]);

  const current = IDENTITY_SLIDES[index];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="border-b border-dashed border-[var(--line)] pb-2.5"
    >
      {/* Mobile: photo + name side by side, badges and thought box full width below.
          sm+: photo spans both rows, everything else stacks beside it. */}
      <div className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-x-3.5 gap-y-2.5 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-x-4 sm:gap-y-1">
        {/* Illustrated Portrait Frame (76x92 mobile, 96x116 desktop) */}
        <div className="row-start-1 sm:row-span-2">
          <div className="relative h-[92px] w-[76px] overflow-hidden rounded-[9px] border border-[var(--line-2)] bg-[var(--card)] p-[3px] shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:h-[116px] sm:w-[96px]">
            <div className="relative h-full w-full overflow-hidden rounded-[6px]">
              <Image
                src="/images/smit-portrait-illustrated.jpg"
                alt="Hand-drawn editorial portrait illustration of Smit Chavan"
                fill
                priority
                sizes="(max-width: 640px) 76px, 96px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Identity + Compact Thought Box */}
        <div className="contents">
          {/* Name, Cycling Designation, Location & Status */}
          <div className="col-start-2 row-start-1 flex min-w-0 flex-wrap items-start justify-between gap-2 self-center sm:self-end">
            <div className="min-w-0">
              <h2 className="font-serif-editorial text-[24px] leading-none tracking-[-0.015em] text-[var(--fg)] sm:text-[28px]">
                Smit Chavan
              </h2>

              <div className="mt-1 flex flex-col items-start gap-y-1 text-[13px] leading-tight text-[var(--muted)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-1.5 sm:gap-y-0.5">
                <div className="relative min-h-[16px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={current.designation}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 2 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -2 }
                      }
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="inline-block font-medium text-[var(--fg-2)]"
                    >
                      {current.designation}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <span className="hidden text-[var(--soft)] sm:inline" aria-hidden="true">
                  &middot;
                </span>

                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Mumbai, India</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex shrink-0 items-center gap-1.5 rounded-[6px] border border-[var(--edge)] bg-[var(--card)] px-2 py-0.5">
                <span className="live-dot" aria-hidden="true" />
                <span className="font-mono-tech text-[10px] whitespace-nowrap text-[var(--muted)]">
                  open to work
                </span>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                title={dark ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[6px] border border-[var(--edge)] bg-[var(--card)] text-[var(--muted)] transition-colors hover:border-[var(--line-2)] hover:bg-[var(--hover)] hover:text-[var(--fg)]"
              >
                {dark ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>

              {/* Compact 4-icon social row beside Open to Work on mobile/tablet (<1280px) */}
              <div className="flex items-center gap-1 xl:hidden">
                <a
                  href={SITE_CONFIG.githubPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.linkedinPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  title="X (Twitter)"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Twitter className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Compact Thought Box */}
          <div className="col-span-2 rounded-[7px] border border-[var(--line-2)] bg-[var(--card)] px-2.5 py-1.5 sm:col-span-1 sm:col-start-2 sm:self-start sm:px-3 sm:py-1.5">
            <div className="min-h-[21px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={current.thought}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 2 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -2 }
                  }
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="font-serif-editorial text-[15px] italic leading-[1.25] text-[var(--fg)] sm:text-[17px]"
                >
                  &ldquo;{current.thought}&rdquo;
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--line)] pt-1">
              <p
                aria-live="polite"
                className="font-mono-tech text-[10px] text-[var(--muted)]"
              >
                {/* Only show the counter once it has a real number; never expose setup/errors to visitors */}
                {visitorStatus === "ready" &&
                  displayCount !== null &&
                  `You're visitor #${displayCount.toLocaleString()}`}
              </p>

              <button
                type="button"
                onClick={nextSlide}
                className="group inline-flex items-center gap-1 rounded-[5px] border border-[var(--edge)] bg-[var(--bg)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--fg-2)] transition-colors hover:border-[var(--line-2)] hover:bg-[var(--hover)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)] active:scale-[0.98]"
              >
                <span>Another thought</span>
                <ArrowUpRight className="h-2.5 w-2.5 text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
