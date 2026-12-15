"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type StepKind = "text" | "svg" | "sticky" | "pause" | "erase";

interface EraseBox {
  x: number;
  y: number;
  width: number;
  height: number;
  targets: string[];
}

interface TimelineStep {
  id: string;
  kind: StepKind;
  durationMs: number;
  // Text props
  text?: string;
  x?: number;
  y?: number;
  color?: string;
  size?: number;
  rotate?: number;
  // SVG stroke props
  path?: string;
  strokeWidth?: number;
  dashed?: boolean;
  // Sticky props
  stickyTitle?: string;
  stickyBody?: string;
  stickyBg?: string;
  stickyBorder?: string;
  // Erase props
  eraseBox?: EraseBox;
}

const WHITEBOARD_STEPS: TimelineStep[] = [
  // 1. Write "System Design"
  {
    id: "sys-design-text",
    kind: "text",
    text: "System Design",
    x: 48,
    y: 78,
    color: "#1E3A8A",
    size: 16,
    rotate: -1.5,
    durationMs: 1150,
  },
  { id: "p1", kind: "pause", durationMs: 320 },
  // 2. Circle around "System Design"
  {
    id: "sys-design-circle",
    kind: "svg",
    path: "M 108 62 C 164 56, 184 74, 178 96 C 172 114, 128 118, 74 114 C 34 110, 28 84, 46 68 C 62 56, 92 60, 114 62",
    color: "#2563EB",
    strokeWidth: 1.7,
    durationMs: 1100,
  },
  // 3. Arrow from System Design -> Backend APIs
  {
    id: "arrow-sys-backend",
    kind: "svg",
    path: "M 180 88 C 218 84, 244 92, 276 106 M 266 108 L 278 107 L 273 96",
    color: "#18181B",
    strokeWidth: 1.65,
    durationMs: 850,
  },
  {
    id: "backend-apis-text",
    kind: "text",
    text: "Backend APIs",
    x: 286,
    y: 96,
    color: "#18181B",
    size: 15,
    rotate: 1.2,
    durationMs: 1000,
  },
  { id: "p2", kind: "pause", durationMs: 420 },
  // 4. Write "frontend " then typo "desgin"
  {
    id: "frontend-prefix",
    kind: "text",
    text: "frontend",
    x: 46,
    y: 170,
    color: "#18181B",
    size: 15,
    rotate: -0.8,
    durationMs: 700,
  },
  {
    id: "frontend-typo",
    kind: "text",
    text: "desgin",
    x: 114,
    y: 169,
    color: "#18181B",
    size: 15,
    rotate: -0.8,
    durationMs: 650,
  },
  { id: "p3", kind: "pause", durationMs: 480 },
  // 5. Cross out "desgin" with red marker
  {
    id: "typo-crossout",
    kind: "svg",
    path: "M 110 181 L 166 175",
    color: "#DC2626",
    strokeWidth: 2.2,
    durationMs: 360,
  },
  { id: "p4", kind: "pause", durationMs: 360 },
  // 6. Real animated eraser wipes "desgin" + crossout stroke
  {
    id: "erase-typo",
    kind: "erase",
    durationMs: 950,
    eraseBox: {
      x: 108,
      y: 165,
      width: 68,
      height: 28,
      targets: ["frontend-typo", "typo-crossout"],
    },
  },
  { id: "p5", kind: "pause", durationMs: 220 },
  // 7. Write corrected "design"
  {
    id: "frontend-fixed",
    kind: "text",
    text: "design ✓",
    x: 114,
    y: 169,
    color: "#1D4ED8",
    size: 15,
    rotate: -1.2,
    durationMs: 780,
  },
  { id: "p6", kind: "pause", durationMs: 380 },
  // 8. Add sticky note: SaaS product ideas
  {
    id: "sticky-saas",
    kind: "sticky",
    x: 452,
    y: 34,
    rotate: 2.2,
    stickyTitle: "product",
    stickyBody: "SaaS product development",
    stickyBg: "#FEF3C7",
    stickyBorder: "#FCD34D",
    durationMs: 420,
  },
  { id: "p7", kind: "pause", durationMs: 350 },
  // 9. Incorrect red dashed arrow -> "old monolith?"
  {
    id: "wrong-arrow",
    kind: "svg",
    path: "M 326 122 C 316 154, 286 172, 248 182 M 256 174 L 246 182 L 257 187",
    color: "#DC2626",
    strokeWidth: 1.6,
    dashed: true,
    durationMs: 720,
  },
  {
    id: "wrong-label",
    kind: "text",
    text: "monolith?",
    x: 192,
    y: 188,
    color: "#DC2626",
    size: 13,
    rotate: -2,
    durationMs: 650,
  },
  { id: "p8", kind: "pause", durationMs: 520 },
  // 10. Real animated eraser wipes wrong arrow & "monolith?"
  {
    id: "erase-wrong-arrow",
    kind: "erase",
    durationMs: 1150,
    eraseBox: {
      x: 186,
      y: 120,
      width: 150,
      height: 92,
      targets: ["wrong-arrow", "wrong-label"],
    },
  },
  { id: "p9", kind: "pause", durationMs: 240 },
  // 11. Draw correct blue arrow -> "AI + LLM Apps"
  {
    id: "correct-arrow",
    kind: "svg",
    path: "M 340 122 C 350 156, 342 184, 326 206 M 321 196 L 325 208 L 336 202",
    color: "#2563EB",
    strokeWidth: 1.7,
    durationMs: 820,
  },
  {
    id: "ai-box",
    kind: "svg",
    path: "M 256 214 L 406 210 L 408 264 L 254 268 Z",
    color: "#1D4ED8",
    strokeWidth: 1.6,
    durationMs: 1050,
  },
  {
    id: "ai-title",
    kind: "text",
    text: "AI + LLM Apps",
    x: 274,
    y: 220,
    color: "#1E3A8A",
    size: 14,
    rotate: -0.6,
    durationMs: 880,
  },
  {
    id: "ai-sub",
    kind: "text",
    text: "n8n · agents · mobile",
    x: 268,
    y: 241,
    color: "#52525B",
    size: 11.5,
    rotate: 0,
    durationMs: 920,
  },
  { id: "p10", kind: "pause", durationMs: 420 },
  // 12. Draw latency / scale graph (bottom left)
  {
    id: "graph-axes",
    kind: "svg",
    path: "M 46 254 L 46 336 L 176 336",
    color: "#18181B",
    strokeWidth: 1.55,
    durationMs: 750,
  },
  {
    id: "graph-curve",
    kind: "svg",
    path: "M 50 326 Q 88 320, 110 292 T 164 262",
    color: "#2563EB",
    strokeWidth: 1.85,
    durationMs: 950,
  },
  {
    id: "graph-label",
    kind: "text",
    text: "scale / latency",
    x: 62,
    y: 242,
    color: "#52525B",
    size: 11.5,
    rotate: -1,
    durationMs: 750,
  },
  { id: "p11", kind: "pause", durationMs: 360 },
  // 13. Add second sticky note: Docker · AWS · Azure
  {
    id: "sticky-cloud",
    kind: "sticky",
    x: 454,
    y: 238,
    rotate: -2.4,
    stickyTitle: "infra & cloud",
    stickyBody: "Docker · AWS · Azure",
    stickyBg: "#E0F2FE",
    stickyBorder: "#7DD3FC",
    durationMs: 420,
  },
  { id: "p12", kind: "pause", durationMs: 380 },
  // 14. Connect AI box -> Cloud sticky & write closing thought
  {
    id: "arrow-ai-cloud",
    kind: "svg",
    path: "M 408 242 C 424 246, 434 256, 448 264 M 438 267 L 450 265 L 444 255",
    color: "#18181B",
    strokeWidth: 1.55,
    durationMs: 680,
  },
  {
    id: "iterate-note",
    kind: "text",
    text: "ship → learn → iterate",
    x: 244,
    y: 308,
    color: "#1D4ED8",
    size: 13.5,
    rotate: 1.4,
    durationMs: 1100,
  },
  // Hold completed board before gentle sweep
  { id: "p-end", kind: "pause", durationMs: 2600 },
];

export function BrainstormWhiteboard() {
  const prefersReducedMotion = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);

  // Phones: render the 640×380 canvas at full size and scale it down as one
  // picture, so text and drawings keep their proportions instead of bunching up.
  const [fitScale, setFitScale] = useState<number | null>(null);
  useEffect(() => {
    const board = boardRef.current;
    if (!board || typeof ResizeObserver === "undefined") return;
    const update = () => {
      const width = board.clientWidth;
      setFitScale(width > 0 && width < 560 ? width / 640 : null);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  // Timeline playback state
  const [stepIndex, setStepIndex] = useState(
    prefersReducedMotion ? WHITEBOARD_STEPS.length : 0,
  );
  const [stepProgress, setStepProgress] = useState(1);

  // Hover pause + cursor message state
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [showCursorMsg, setShowCursorMsg] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const hoverTimerRef = useRef<number | null>(null);
  const isInsideRef = useRef(false);

  // Active step & erasing guard (never interrupt an erasing animation midway)
  const currentStep = WHITEBOARD_STEPS[stepIndex];
  const isCurrentlyErasing = currentStep?.kind === "erase";

  // Sequenced requestAnimationFrame timeline controller
  useEffect(() => {
    if (prefersReducedMotion) {
      setStepIndex(WHITEBOARD_STEPS.length);
      setStepProgress(1);
      return;
    }

    if (stepIndex >= WHITEBOARD_STEPS.length) {
      // Smoothly restart the brainstorming sequence
      const resetTimer = window.setTimeout(() => {
        setStepIndex(0);
        setStepProgress(0);
      }, 450);
      return () => window.clearTimeout(resetTimer);
    }

    if (isPausedByHover && !isCurrentlyErasing) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let localProgress = stepProgress;
    const duration = Math.max(100, currentStep.durationMs);

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      localProgress = Math.min(1, localProgress + dt / duration);
      setStepProgress(localProgress);

      if (localProgress >= 1) {
        setStepIndex((prev) => prev + 1);
        setStepProgress(0);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex, isPausedByHover, isCurrentlyErasing, prefersReducedMotion]);

  const updateCursor = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const maxX = typeof window !== "undefined" ? window.innerWidth - 225 : e.clientX + 14;
    const maxY = typeof window !== "undefined" ? window.innerHeight - 48 : e.clientY + 16;
    setCursorPos({
      x: Math.min(Math.max(e.clientX + 14, 10), maxX),
      y: Math.min(Math.max(e.clientY + 16, 10), maxY),
    });
  };

  const triggerHoverThought = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || prefersReducedMotion) return;
    updateCursor(e);
    if (isInsideRef.current) return;
    isInsideRef.current = true;

    if (!isCurrentlyErasing) {
      setIsPausedByHover(true);
    }
    setShowCursorMsg(true);

    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setShowCursorMsg(false);
      setIsPausedByHover(false);
    }, 2400);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    triggerHoverThought(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || prefersReducedMotion) return;
    if (!isInsideRef.current) {
      triggerHoverThought(e);
    } else {
      updateCursor(e);
    }
  };

  const handlePointerLeave = () => {
    isInsideRef.current = false;
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setShowCursorMsg(false);
    setIsPausedByHover(false);
  };

  // Helper: compute visibility & erase progress for any element ID
  const getItemState = (id: string, idx: number) => {
    const isCompleted = idx < stepIndex;
    const isCurrent = idx === stepIndex;
    const progress = isCompleted ? 1 : isCurrent ? stepProgress : 0;

    // Check if an erase step has wiped (or is wiping) this item
    let erasedRatio = 0;
    for (let i = 0; i <= Math.min(stepIndex, WHITEBOARD_STEPS.length - 1); i++) {
      const s = WHITEBOARD_STEPS[i];
      if (s.kind === "erase" && s.eraseBox?.targets.includes(id)) {
        if (i < stepIndex) {
          erasedRatio = 1;
        } else if (i === stepIndex) {
          erasedRatio = stepProgress;
        }
      }
    }

    return { progress, erasedRatio, isActive: isCurrent };
  };

  // Active eraser position if currently erasing
  const activeEraseBox = isCurrentlyErasing ? currentStep.eraseBox : undefined;
  const eraserX = activeEraseBox
    ? activeEraseBox.x + activeEraseBox.width * stepProgress
    : 0;
  const eraserY = activeEraseBox
    ? activeEraseBox.y +
      activeEraseBox.height * 0.3 +
      Math.sin(stepProgress * Math.PI * 6) * 4
    : 0;

  return (
    <div
      ref={boardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role="region"
      aria-label="Self-writing brainstorming whiteboard"
      className="relative h-[370px] w-full overflow-hidden rounded-[12px] border border-[var(--edge)] bg-[#FCFBF7] shadow-[0_6px_24px_rgba(0,0,0,0.04)] dark:bg-[#E9E6DD] dark:brightness-[0.97] select-none sm:h-[395px]"
      style={{
        ...(fitScale ? { height: Math.round(380 * fitScale) } : null),
        backgroundImage:
          "radial-gradient(rgba(120, 113, 108, 0.16) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Top-left subtle baseline note */}
      <div className="pointer-events-none absolute top-2.5 left-3.5 z-10 flex items-center gap-2">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isPausedByHover && !isCurrentlyErasing
              ? "bg-amber-500"
              : "animate-pulse bg-blue-600/80"
          }`}
          aria-hidden="true"
        />
        <span className="font-hand text-[11px] tracking-[0.03em] text-zinc-500">
          beyond the stack · live notes
        </span>
      </div>

      {/* Baseline Completed Corner Note (already on board on arrival); hidden on the
          scaled-down phone board, where it would overlap the first drawing */}
      {!fitScale && (
        <div className="pointer-events-none absolute top-8 left-12 -rotate-[1deg] font-hand text-[11px] text-zinc-500">
          React + Next.js foundation ✓
        </div>
      )}

      {/* Scalable Board Canvas */}
      <div
        className="relative h-full w-full"
        style={
          fitScale
            ? { width: 640, height: 380, transform: `scale(${fitScale})`, transformOrigin: "0 0" }
            : undefined
        }
      >
        {/* SVG Layer: Animated Strokes & Hand-Drawn Diagrams */}
        <svg
          viewBox="0 0 640 380"
          preserveAspectRatio="xMidYMid meet"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {WHITEBOARD_STEPS.map((step, idx) => {
            if (step.kind !== "svg" || !step.path) return null;
            const { progress, erasedRatio } = getItemState(step.id, idx);
            if (progress <= 0 || erasedRatio >= 1) return null;

            return (
              <path
                key={step.id}
                d={step.path}
                stroke={step.color ?? "#18181B"}
                strokeWidth={step.strokeWidth ?? 1.65}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={step.dashed ? "5 4" : undefined}
                pathLength={1}
                strokeDashoffset={1 - progress}
                style={{
                  strokeDasharray: step.dashed
                    ? "5 4"
                    : `${progress} ${1 - progress}`,
                  opacity: erasedRatio > 0 ? Math.max(0, 1 - erasedRatio * 1.15) : 0.82,
                }}
              />
            );
          })}
        </svg>

        {/* Handwritten Text Layer (Progressive Ink Reveal + Real Eraser Wipe Clip) */}
        {WHITEBOARD_STEPS.map((step, idx) => {
          if (step.kind !== "text" || !step.text) return null;
          const { progress, erasedRatio, isActive } = getItemState(step.id, idx);
          if (progress <= 0 || erasedRatio >= 1) return null;

          const leftPercent = ((step.x ?? 0) / 640) * 100;
          const topPercent = ((step.y ?? 0) / 380) * 100;
          const rightClip = (1 - progress) * 100;
          const leftClip = erasedRatio * 100;

          return (
            <div
              key={step.id}
              style={{
                left: `${leftPercent}%`,
                top: `${topPercent}%`,
                transform: `rotate(${step.rotate ?? 0}deg)`,
                color: step.color ?? "#18181B",
                fontSize: `${step.size ?? 14}px`,
                clipPath: `inset(0 ${rightClip}% 0 ${leftClip}%)`,
              }}
              className="pointer-events-none absolute font-hand leading-tight font-medium whitespace-nowrap"
            >
              <span>{step.text}</span>
              {isActive && progress < 0.98 && !prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-blue-600 align-middle"
                />
              )}
            </div>
          );
        })}

        {/* Sticky Notes Layer */}
        {WHITEBOARD_STEPS.map((step, idx) => {
          if (step.kind !== "sticky") return null;
          const { progress } = getItemState(step.id, idx);
          if (progress <= 0) return null;

          const leftPercent = ((step.x ?? 0) / 640) * 100;
          const topPercent = ((step.y ?? 0) / 380) * 100;

          return (
            <div
              key={step.id}
              style={{
                left: `${leftPercent}%`,
                top: `${topPercent}%`,
                transform: `rotate(${step.rotate ?? 0}deg) scale(${0.92 + 0.08 * progress})`,
                opacity: progress,
                backgroundColor: step.stickyBg,
                borderColor: step.stickyBorder,
              }}
              className="pointer-events-none absolute w-[142px] rounded-[4px] border p-2.5 font-hand shadow-[0_3px_10px_rgba(0,0,0,0.08)] sm:w-[152px]"
            >
              <span className="block text-[9.5px] tracking-[0.05em] text-zinc-700/75 uppercase">
                {step.stickyTitle}
              </span>
              <p className="mt-0.5 text-[12px] leading-snug font-medium text-zinc-900">
                {step.stickyBody}
              </p>
            </div>
          );
        })}

        {/* Real Animated Whiteboard Eraser */}
        {activeEraseBox && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            style={{
              left: `${(eraserX / 640) * 100}%`,
              top: `${(eraserY / 380) * 100}%`,
              transform: "translate(-50%, -50%) rotate(-8deg)",
            }}
            className="pointer-events-none absolute z-20 flex h-5 w-9 flex-col overflow-hidden rounded-[3px] border border-zinc-400 shadow-[0_3px_8px_rgba(0,0,0,0.18)]"
          >
            <div className="h-2 w-full bg-zinc-700" />
            <div className="flex-1 w-full bg-zinc-200" />
          </div>
        )}
      </div>

      {/* Playful Cursor Message on Hover (viewport-relative fixed coordinates) */}
      <AnimatePresence>
        {showCursorMsg && !prefersReducedMotion && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -2, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            style={{
              left: cursorPos.x,
              top: cursorPos.y,
            }}
            className="pointer-events-none fixed z-50 rounded-[10px] rounded-tl-[2px] border border-[var(--line-2)] bg-[var(--bg)]/95 px-2.5 py-1.5 font-hand text-[11.5px] leading-tight whitespace-nowrap text-[var(--fg)] shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
          >
            shhh... let me complete this thought.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Marker Tray */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-0 flex items-center gap-2 rounded-t-[6px] border border-b-0 border-zinc-200 bg-white/90 px-2.5 py-1"
      >
        <span className="h-1.5 w-6 rounded-full bg-blue-600/80" />
        <span className="h-1.5 w-6 rounded-full bg-zinc-800/80" />
        <span className="h-1.5 w-5 rounded-full bg-red-600/80" />
        <span className="ml-1 h-2 w-4 rounded-[2px] border border-zinc-300 bg-white" />
      </div>
    </div>
  );
}
