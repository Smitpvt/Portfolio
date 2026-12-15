"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";

type CursorMode = "default" | "interactive" | "project" | "hidden";

// Elements where the OS cursor takes over: form fields, the whiteboard,
// and readable text (so visitors get a normal I-beam for reading/selecting)
const NATIVE_CURSOR_SELECTOR =
  'input, textarea, select, [aria-label="Self-writing brainstorming whiteboard"]';
const READABLE_TEXT_SELECTOR =
  "p, li, dd, dt, h1, h2, h3, h4, blockquote, figcaption, [data-cursor='text']";
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [role="tab"], label';

function getMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  if (target.closest(NATIVE_CURSOR_SELECTOR)) return "hidden";
  if (target.closest('[data-cursor="project"]')) return "project";
  if (target.closest(INTERACTIVE_SELECTOR)) return "interactive";
  if (target.closest(READABLE_TEXT_SELECTOR)) return "hidden";
  return "default";
}

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mq = window.matchMedia("(any-pointer: fine)");
    if (!mq.matches) return;

    // Listeners are attached once; React bails out of identical state updates.
    // Coming off text into a gap, wait briefly before showing the kunai again so
    // it doesn't flash between paragraphs.
    let currentMode: CursorMode = "default";
    let showTimer: number | undefined;

    const applyMode = (next: CursorMode) => {
      if (next === currentMode) {
        window.clearTimeout(showTimer);
        showTimer = undefined;
        return;
      }
      if (currentMode === "hidden" && next === "default") {
        if (showTimer === undefined) {
          showTimer = window.setTimeout(() => {
            showTimer = undefined;
            currentMode = "default";
            setMode("default");
          }, 140);
        }
        return;
      }
      window.clearTimeout(showTimer);
      showTimer = undefined;
      currentMode = next;
      setMode(next);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setEnabled(false);
        setVisible(false);
        return;
      }
      setEnabled(true);
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      applyMode(getMode(e.target));
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") setIsPressed(true);
    };

    const handlePointerUp = () => setIsPressed(false);

    const handleMouseLeave = () => {
      setVisible(false);
      setIsPressed(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.clearTimeout(showTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  useEffect(() => {
    const root = document.documentElement;
    if (enabled && visible && mode !== "hidden" && !prefersReducedMotion) {
      root.classList.add("has-custom-cursor");
    } else {
      root.classList.remove("has-custom-cursor");
    }
    return () => root.classList.remove("has-custom-cursor");
  }, [enabled, visible, mode, prefersReducedMotion]);

  if (prefersReducedMotion || !enabled) return null;

  const isVisible = visible && mode !== "hidden";

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: mouseX,
        y: mouseY,
      }}
      animate={{
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.12 }}
      className="pointer-events-none fixed top-0 left-0 z-[9999]"
    >
      {/* Kunai SVG — tip anchored at (0, 0) */}
      {/* Aim (tilt) over clickable things; quick forward stab on click */}
      <motion.div
        animate={{
          scale: isPressed ? 0.92 : mode === "interactive" || mode === "project" ? 1.1 : 1,
          rotate: mode === "interactive" || mode === "project" ? -14 : 0,
          x: isPressed ? -4 : 0,
          y: isPressed ? -4 : 0,
        }}
        transition={
          isPressed
            ? { duration: 0.07, ease: "easeOut" }
            : { type: "spring", stiffness: 520, damping: 22, mass: 0.6 }
        }
        style={{ transformOrigin: "2px 2px" }}
        className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)] dark:[filter:drop-shadow(0_0_1px_rgba(255,255,255,0.95))_drop-shadow(0_0_3px_rgba(255,255,255,0.35))]"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Faceted Black Blade (tip at 2,2) */}
          <path d="M2 2L14.5 7.5L11.5 11.5L2 2Z" fill="#27272A" />
          <path d="M2 2L11.5 11.5L7.5 14.5L2 2Z" fill="#111113" />
          <path
            d="M2 2L14.5 7.5L11.5 11.5L7.5 14.5L2 2Z"
            stroke="#09090B"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />

          {/* Guard Collar */}
          <path
            d="M11 11L15 15"
            stroke="#18181B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Khaki Wrapped Handle */}
          <path
            d="M13.5 13.5L22.5 22.5"
            stroke="#A8A173"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {/* Handle Wrap Stripes */}
          <path
            d="M14.5 16.3L16.3 14.5M16.5 18.3L18.3 16.5M18.5 20.3L20.3 18.5M20.5 22.3L22.3 20.5"
            stroke="#27272A"
            strokeWidth="0.95"
            strokeLinecap="round"
          />

          {/* Pommel Ring */}
          <circle
            cx="24.5"
            cy="24.5"
            r="2.8"
            fill="none"
            stroke="#18181B"
            strokeWidth="2"
          />
        </svg>
      </motion.div>

      {/* Subtle "view ↗" badge on Project Folder Cards */}
      {mode === "project" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="ml-5 -mt-1 rounded-full bg-[var(--fg)] px-2 py-0.5 font-mono-tech text-[9.5px] tracking-[0.04em] whitespace-nowrap text-[var(--bg)] shadow-[0_3px_10px_rgba(0,0,0,0.18)]"
        >
          view ↗
        </motion.div>
      )}
    </motion.div>
  );
}
