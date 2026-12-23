"use client";

import { useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CertificationsFolder3D } from "@/components/sections/CertificationsFolder3D";
import { SITE_CONFIG } from "@/lib/utils";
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


const BUILDING_LABELS = [
  "CURRENTLY BUILDING",
  "FULL STACK SYSTEMS",
  "AI & PRODUCT IDEAS",
];

function GitHubBrandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInBrandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function XBrandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramBrandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface FloatingSocialItem {
  id: string;
  name: string;
  handle: string;
  href: string;
  external: boolean;
  left: string;
  top: string;
  isHigh: boolean;
  duration: number;
  delay: number;
  renderIcon: () => React.ReactNode;
}

const FLOATING_SOCIALS: FloatingSocialItem[] = [
  {
    id: "github",
    name: "GitHub",
    handle: "Smitpvt",
    href: SITE_CONFIG.githubPlaceholder,
    external: true,
    left: "14px",
    top: "0px",
    isHigh: true,
    duration: 3.8,
    delay: 0,
    renderIcon: () => <GitHubBrandIcon />,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "smit-chavan20",
    href: SITE_CONFIG.linkedinPlaceholder,
    external: true,
    left: "112px",
    top: "37px",
    isHigh: false,
    duration: 4.3,
    delay: 0.5,
    renderIcon: () => <LinkedInBrandIcon />,
  },
  {
    id: "x",
    name: "X",
    handle: "@Smit_1104",
    href: SITE_CONFIG.twitterUrl,
    external: true,
    left: "22px",
    top: "91px",
    isHigh: true,
    duration: 4.0,
    delay: 1.0,
    renderIcon: () => <XBrandIcon />,
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@smit.1104",
    href: SITE_CONFIG.instagramUrl,
    external: true,
    left: "114px",
    top: "137px",
    isHigh: false,
    duration: 4.6,
    delay: 0.3,
    renderIcon: () => <InstagramBrandIcon />,
  },
  {
    id: "email",
    name: "Email",
    handle: "smitchavan1104@gmail.com",
    href: `mailto:${SITE_CONFIG.emailPlaceholder}`,
    external: false,
    left: "18px",
    top: "187px",
    isHigh: true,
    duration: 4.2,
    delay: 0.8,
    renderIcon: () => <Mail className="h-[19px] w-[19px]" aria-hidden="true" />,
  },
];

export function LeftMarginSidebar() {
  const prefersReducedMotion = useReducedMotion();
  const [labelIndex, setLabelIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const asideRef = useRef<HTMLElement>(null);
  const tops = useAnchorTops(asideRef, ANCHORS);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setLabelIndex((prev) => (prev + 1) % BUILDING_LABELS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <aside
      ref={asideRef}
      aria-label="Left margin annotations and social links"
      className="pointer-events-none absolute top-0 bottom-0 right-[calc(100%+20px)] hidden w-[240px] [overflow-y:clip] xl:block"
    >
      {/* 1. Small Rotating Status Label */}
      <div
        style={{ top: "82px" }}
        className="absolute right-0 flex items-center gap-2"
      >
        <span className="live-dot" aria-hidden="true" />
        <div className="min-w-[140px] text-right">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={BUILDING_LABELS[labelIndex]}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -2 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="inline-block font-mono-tech text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase"
            >
              {BUILDING_LABELS[labelIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* 2. Vertical Handwritten Note + Extended Thin Vertical Line */}
      <div
        aria-hidden="true"
        style={{ top: "132px" }}
        className="absolute right-2 flex flex-col items-center gap-2.5"
      >
        <svg
          viewBox="0 0 16 16"
          className="h-3.5 w-3.5 text-[var(--soft)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        >
          <path d="M8 2v12M2 8h12M4.5 4.5l7 7M11.5 4.5l-7 7" />
        </svg>

        <p
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
          }}
          className="font-hand text-[12px] tracking-[0.14em] text-[var(--muted)] uppercase"
        >
          DESIGNED &amp; BUILT WITH CURIOSITY
        </p>

        <span className="block h-44 w-px border-r border-dashed border-[var(--line-2)]" />
      </div>

      {/* 3. Dispersed Zigzag Floating Social Icons (non-sticky, scrolls naturally with page) */}
      <nav
        aria-label="Social profiles"
        style={{ top: "235px" }}
        className="pointer-events-auto absolute left-0 h-[230px] w-[165px]"
      >
          {FLOATING_SOCIALS.map((item) => {
            const isHovered = hoveredId === item.id;
            return (
              <motion.div
                key={item.id}
                style={{ left: item.left, top: item.top }}
                animate={
                  prefersReducedMotion || isHovered
                    ? { y: 0 }
                    : { y: [0, -6, 0] }
                }
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute"
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={`${item.name}: ${item.handle}`}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  className="group relative inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] transition-colors duration-200 hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
                >
                  <span className="inline-flex transition-transform duration-200 group-hover:scale-[1.14] group-active:scale-95">
                    {item.renderIcon()}
                  </span>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: item.isHigh ? 4 : -4 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: item.isHigh ? 4 : -4 }
                        }
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={
                          item.isHigh
                            ? "absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 rounded-full border border-[var(--line-2)] bg-[var(--card)] px-2.5 py-1 font-mono-tech text-[10.5px] whitespace-nowrap text-[var(--fg)] shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                            : "absolute top-full left-1/2 z-20 mt-1.5 -translate-x-1/2 rounded-full border border-[var(--line-2)] bg-[var(--card)] px-2.5 py-1 font-mono-tech text-[10.5px] whitespace-nowrap text-[var(--fg)] shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                        }
                      >
                        {item.handle}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </a>
              </motion.div>
            );
          })}
        </nav>

      {/* 4. Floating 3D Certifications Folder aligned with lower About / Education transition */}
      <div
        style={anchorAt(tops, ABOUT, 460)}
        className="pointer-events-auto absolute left-2"
      >
        <CertificationsFolder3D />
      </div>

      {/* 5. Two Handwritten Floating Annotations in left sidebar */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, SKILLS, 150), rotate: "-2deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{
          duration: 4.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-3 max-w-[190px] font-hand text-[13.5px] leading-snug text-[var(--muted)]"
      >
        debugging life, one line at a time.
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, SKILLS, 460), rotate: "1.8deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{
          duration: 5.1,
          delay: 0.45,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-5 max-w-[190px] font-hand text-[13.5px] leading-snug text-[var(--muted)]"
      >
        just one more thing to build.
      </motion.div>

      {/* 6. Handwritten Archive Note + Hand-Drawn Curved Arrow pointing right */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, WORK, 120), rotate: "-2.2deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={{
          duration: 4.9,
          delay: 0.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-4 flex max-w-[185px] flex-col items-end font-hand text-[13.5px] leading-snug text-[var(--muted)]"
      >
        <p className="text-left">ideas turned into something real.</p>
        <svg
          width="76"
          height="28"
          viewBox="0 0 76 28"
          fill="none"
          className="mt-1 mr-1 text-[var(--muted)]"
        >
          <path
            d="M 6 6 C 28 3, 50 9, 68 21"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="3 2"
          />
          <path
            d="M 62 22.5 L 69.5 22 L 66.5 15"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* 7. Handwritten Note aligned alongside Experience */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, EXPERIENCE, 70), rotate: "-1.5deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-4 max-w-[185px] font-hand text-[13px] leading-snug text-[var(--muted)]"
      >
        working from Mumbai,
        <br />
        shipping anywhere.
      </motion.div>

      {/* 7b. Open Source: handwritten note + dashed arrow pointing at the cards */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, OPEN_SOURCE, 120), rotate: "-2deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{
          duration: 4.7,
          delay: 0.3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-4 flex max-w-[185px] flex-col items-end font-hand text-[13.5px] leading-snug text-[var(--muted)]"
      >
        <p className="text-left">
          small fixes,
          <br />
          real merges.
        </p>
        <svg
          width="76"
          height="28"
          viewBox="0 0 76 28"
          fill="none"
          className="mt-1 mr-1 text-[var(--muted)]"
        >
          <path
            d="M 6 6 C 28 3, 50 9, 68 21"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="3 2"
          />
          <path
            d="M 62 22.5 L 69.5 22 L 66.5 15"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* 8. Small Handwritten Note near Human Side */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, INTERESTS, 30), rotate: "-1.8deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
        transition={{
          duration: 4.9,
          delay: 0.25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-5 max-w-[175px] font-hand text-[13px] leading-snug text-[var(--muted)]"
      >
        life outside the terminal.
      </motion.div>

      {/* 9. Closing Handwritten Note near Say Hi */}
      <motion.div
        aria-hidden="true"
        style={{ ...anchorAt(tops, CONTACT, 90), rotate: "-2deg" }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{
          duration: 5.1,
          delay: 0.35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-4 max-w-[185px] font-hand text-[13px] leading-snug text-[var(--muted)]"
      >
        always down for a good chat.
      </motion.div>

    </aside>
  );
}
