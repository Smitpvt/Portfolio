"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { VisitorThoughtBoard } from "@/components/sections/VisitorThoughtBoard";
import { SdlcCycleWidget } from "@/components/sidebar/SdlcCycleWidget";
import { anchorAt, useAnchorTops } from "@/lib/useAnchorTops";

// Sections the margin notes sit beside (offsets below are measured from these)
const ABOUT = "#about";
const SKILLS = "#skills";
const WORK = "#work";
const EXPERIENCE = "#experience";
const OPEN_SOURCE = "#open-source";
const INTERESTS = 'section[aria-label="Personal Interests"]';
const CONTACT = "#contact";
const ANCHORS = [
  ABOUT,
  SKILLS,
  WORK,
  EXPERIENCE,
  OPEN_SOURCE,
  INTERESTS,
  CONTACT,
] as const;


const MARGIN_NOTES = [
  {
    text: "built with curiosity in Mumbai.",
    top: "235px",
    rotate: "-2.5deg",
  },
  {
    text: "open to meaningful work.",
    top: "390px",
    rotate: "2deg",
  },
];

// Notes pinned beside a section rather than at a fixed height
const ANCHORED_NOTES = [
  {
    text: "coffee, code & creative ideas.",
    anchor: ABOUT,
    offset: 300,
    rotate: "-1.5deg",
  },
  {
    text: "currently turning ideas into reality.",
    anchor: SKILLS,
    offset: 130,
    rotate: "1.8deg",
  },
];

export function RightMarginSidebar() {
  const prefersReducedMotion = useReducedMotion();
  const asideRef = useRef<HTMLElement>(null);
  const tops = useAnchorTops(asideRef, ANCHORS);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <aside
      ref={asideRef}
      aria-label="Margin notes and visitor thought board"
      className="pointer-events-none absolute top-0 bottom-0 left-[calc(100%+28px)] hidden w-[224px] [overflow-y:clip] xl:block"
    >
      {/* 1. Floating HIRE ME / AVAILABLE FOR WORK Tag */}
      <motion.button
        type="button"
        onClick={scrollToContact}
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -4, 0] }
        }
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ top: "86px" }}
        className="pointer-events-auto absolute left-0 inline-flex -rotate-[1.5deg] items-center gap-2 rounded-[8px] border border-[var(--edge)] bg-[var(--card)] px-3 py-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors hover:border-[var(--line-2)] hover:bg-[var(--hover)]"
      >
        <span className="live-dot" aria-hidden="true" />
        <span className="font-mono-tech text-[10.5px] tracking-wider text-[var(--fg)] uppercase">
          HIRE ME
        </span>
        <ArrowUpRight className="h-3 w-3 text-[var(--muted)]" />
      </motion.button>

      {/* 2. Handwritten Margin Location Notes */}
      {MARGIN_NOTES.map((note, idx) => (
        <motion.div
          key={note.text}
          aria-hidden="true"
          style={{ top: note.top, rotate: note.rotate }}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -3.5, 0] }
          }
          transition={{
            duration: 4.5 + idx * 0.4,
            delay: idx * 0.35,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1 max-w-[185px] font-hand text-[13.5px] leading-snug text-[var(--muted)]"
        >
          {note.text}
        </motion.div>
      ))}
      {ANCHORED_NOTES.map((note, i) => (
        <motion.div
          key={note.text}
          aria-hidden="true"
          style={{ ...anchorAt(tops, note.anchor, note.offset), rotate: note.rotate }}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -3.5, 0] }
          }
          transition={{
            duration: 4.5 + (i + 2) * 0.4,
            delay: (i + 2) * 0.35,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1 max-w-[185px] font-hand text-[13.5px] leading-snug text-[var(--muted)]"
        >
          {note.text}
        </motion.div>
      ))}

      {/* 3. Interactive Visitor Thought Board */}
      <div
        style={{ top: "510px" }}
        className="pointer-events-auto absolute left-0 w-full"
      >
        <VisitorThoughtBoard variant="sidebar" />
      </div>

      {/* 4. Animated SDLC Cycle aligned near Bootstrap / Socket.IO rows */}
      <div
        style={anchorAt(tops, SKILLS, 300)}
        className="pointer-events-auto absolute left-0 w-full"
      >
        <SdlcCycleWidget />
      </div>

      {/* 5. Handwritten Archive Note + Hand-Drawn Curved Arrow pointing left */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, WORK, 430), rotate: "2deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={{
          duration: 5.2,
          delay: 0.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-2 flex max-w-[185px] flex-col items-start font-hand text-[13.5px] leading-snug text-[var(--muted)]"
      >
        <p className="text-left">built, broken, fixed &amp; shipped.</p>
        <svg
          width="76"
          height="28"
          viewBox="0 0 76 28"
          fill="none"
          className="mt-1 ml-1 text-[var(--muted)]"
        >
          <path
            d="M 70 6 C 48 3, 26 9, 8 21"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="3 2"
          />
          <path
            d="M 14 22.5 L 6.5 22 L 9.5 15"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* 6. Playful Freelance Cross-Out Note aligned near Experience */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, EXPERIENCE, 90), rotate: "1.5deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{
          duration: 4.8,
          delay: 0.35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-8 flex max-w-[195px] flex-col items-center font-hand leading-snug select-none"
      >
        <span className="-rotate-[2deg] text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
          clear scope ✓
        </span>
        <span className="relative mt-1 text-[13px] whitespace-nowrap text-[var(--muted)]/85">
          &ldquo;just a quick change&rdquo;
          <svg
            viewBox="0 0 130 14"
            fill="none"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-3 w-full -translate-y-1/2"
          >
            <path
              d="M 2 9 C 38 4, 88 10, 127 5"
              stroke="#DC2626"
              strokeOpacity="0.8"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </motion.div>

      {/* 6b. Open Source: hand-drawn branch → merge doodle */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, OPEN_SOURCE, 150), rotate: "1.5deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{
          duration: 5,
          delay: 0.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-6 flex flex-col items-start gap-1.5 font-hand text-[var(--muted)] select-none"
      >
        <svg
          width="120"
          height="46"
          viewBox="0 0 120 46"
          fill="none"
          className="text-[var(--muted)]"
        >
          {/* main line */}
          <path
            d="M 6 34 L 114 34"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* my branch: out and back in */}
          <path
            d="M 22 34 C 30 12, 44 10, 56 10 C 70 10, 82 14, 92 34"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="3 2"
          />
          <circle cx="6" cy="34" r="2.5" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="22" cy="34" r="2.5" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="56" cy="10" r="2.5" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="92" cy="34" r="3.5" fill="var(--live)" stroke="var(--live)" strokeWidth="1.2" />
          <circle cx="114" cy="34" r="2.5" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="-rotate-[1.5deg] text-[13px] leading-snug">
          fork &rarr; fix &rarr;{" "}
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            merged ✓
          </span>
        </span>
      </motion.div>

      {/* 7. Small Handwritten Note near Human Side */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, INTERESTS, 60), rotate: "2deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
        transition={{
          duration: 5.1,
          delay: 0.45,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-4 max-w-[175px] font-hand text-[13px] leading-snug text-[var(--muted)]"
      >
        still human behind the code.
      </motion.div>

      {/* 8. Minimal Back to Top + Handwritten Caption near Say Hi */}
      <motion.div
        style={anchorAt(tops, CONTACT, 300)}
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{
          duration: 4.8,
          delay: 0.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-auto absolute left-4 flex flex-col items-start gap-2"
      >
        <span
          aria-hidden="true"
          className="-rotate-[2deg] font-hand text-[12.5px] text-[var(--muted)]"
        >
          missed something?
        </span>
        <button
          type="button"
          onClick={scrollToTop}
          className="group/top inline-flex rotate-[1.5deg] items-center gap-2 rounded-full border border-[var(--line-2)] bg-[var(--card)] px-3.5 py-1.5 font-hand text-[13px] text-[var(--fg)] shadow-[0_3px_10px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-2)] hover:shadow-[0_6px_16px_rgba(24,20,14,0.09)] active:scale-95"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="text-emerald-600 transition-transform duration-300 ease-out group-hover/top:translate-x-0.5 group-hover/top:-translate-y-1 dark:text-emerald-400"
          >
            <path
              d="M14 2L2.5 7.2l4.4 1.9L8.8 13.5 14 2Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.9 9.1L14 2"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
          <span>back up we go!</span>
        </button>
      </motion.div>
    </aside>
  );
}
