"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Compass,
  FlaskConical,
  PenTool,
  Rocket,
  Search,
  Wrench,
} from "lucide-react";

const SDLC_STAGES = [
  { label: "Planning", tilt: "-2deg", Icon: Compass },
  { label: "Analysis", tilt: "2deg", Icon: Search },
  { label: "Design", tilt: "-1.5deg", Icon: PenTool },
  { label: "Development", tilt: "2deg", Icon: Code2 },
  { label: "Testing", tilt: "-2.5deg", Icon: FlaskConical },
  { label: "Deployment", tilt: "1.5deg", Icon: Rocket },
  { label: "Maintenance", tilt: "-2deg", Icon: Wrench },
] as const;

const CYCLE_DURATION_SEC = 14;
const STAGE_INTERVAL_MS = (CYCLE_DURATION_SEC * 1000) / SDLC_STAGES.length;

const BOX_SIZE = 224;
const CENTER = BOX_SIZE / 2;
const RADIUS = 68;
const LABEL_RADIUS = 93;

function getPoint(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  };
}

export function SdlcCycleWidget() {
  const prefersReducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % SDLC_STAGES.length);
    }, STAGE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const glitchTimer = window.setInterval(() => {
      setIsGlitching(true);
      window.setTimeout(() => setIsGlitching(false), 320);
    }, 5200);
    return () => window.clearInterval(glitchTimer);
  }, [prefersReducedMotion]);

  const current = SDLC_STAGES[activeStage];
  const stepDeg = 360 / SDLC_STAGES.length;

  return (
    <motion.div
      aria-label="Software Development Life Cycle diagram"
      animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
      className="flex w-full flex-col items-center select-none"
    >
      {/* Tiny Handwritten Annotation Above */}
      <span className="mb-0.5 -rotate-[2deg] self-start pl-3 font-hand text-[11.5px] text-[var(--muted)]">
        daily dev life...
      </span>

      {/* Circular SDLC Loop */}
      <div className="relative" style={{ width: BOX_SIZE, height: BOX_SIZE }}>
        {/* Curved Connecting Arrows Between Every Stage */}
        <svg
          width={BOX_SIZE}
          height={BOX_SIZE}
          viewBox={`0 0 ${BOX_SIZE} ${BOX_SIZE}`}
          aria-hidden="true"
          className="absolute inset-0 overflow-visible"
        >
          <defs>
            <marker
              id="sdlc-arrowhead"
              markerWidth="6"
              markerHeight="6"
              refX="4.5"
              refY="3"
              orient="auto"
            >
              <path
                d="M 0.5 0.8 L 5 3 L 0.5 5.2"
                fill="none"
                stroke="var(--fg-3)"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
            <marker
              id="sdlc-arrowhead-active"
              markerWidth="6"
              markerHeight="6"
              refX="4.5"
              refY="3"
              orient="auto"
            >
              <path
                d="M 0.5 0.8 L 5 3 L 0.5 5.2"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {SDLC_STAGES.map((stage, idx) => {
            const startAngle = -90 + idx * stepDeg + 15;
            const endAngle = -90 + (idx + 1) * stepDeg - 16;
            const start = getPoint(startAngle, RADIUS);
            const end = getPoint(endAngle, RADIUS);
            const isActiveArc = idx === activeStage;

            return (
              <path
                key={`arc-${stage.label}`}
                d={`M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${RADIUS} ${RADIUS} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`}
                fill="none"
                stroke={isActiveArc ? "#10b981" : "var(--line-2)"}
                strokeWidth={isActiveArc ? "1.5" : "1.15"}
                markerEnd={
                  isActiveArc
                    ? "url(#sdlc-arrowhead-active)"
                    : "url(#sdlc-arrowhead)"
                }
                className="transition-colors duration-300"
              />
            );
          })}
        </svg>

        {/* Orbiting Glowing Indicator */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [0, 360] }}
            transition={{
              duration: CYCLE_DURATION_SEC,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute inset-0"
          >
            <span
              style={{
                top: CENTER - RADIUS - 4,
                left: CENTER - 4,
              }}
              className="absolute h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_2px_rgba(16,185,129,0.75)]"
            />
          </motion.div>
        )}

        {/* Center Active Stage Readout */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
          <span className="-rotate-[1.5deg] font-hand text-[9.5px] tracking-[0.12em] text-[var(--muted)] uppercase">
            SDLC
          </span>{" "}
          {/* space keeps screen readers from reading "SDLCPlanning" */}
          <span className="mt-0.5 -rotate-[1deg] font-hand text-[12.5px] font-semibold tracking-[0.01em] text-[var(--fg)]">
            {current.label}
          </span>
        </div>

        {/* 7 Stage Nodes + Stage Labels */}
        {SDLC_STAGES.map((stage, idx) => {
          const angle = -90 + idx * stepDeg;
          const nodePos = getPoint(angle, RADIUS);
          const labelPos = getPoint(angle, LABEL_RADIUS);
          const isActive = idx === activeStage;
          const Icon = stage.Icon;

          return (
            <div key={stage.label}>
              <button
                type="button"
                onClick={() => setActiveStage(idx)}
                title={stage.label}
                aria-label={stage.label}
                style={{
                  left: nodePos.x,
                  top: nodePos.y,
                  transform: "translate(-50%, -50%)",
                }}
                className={`absolute flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
                  isActive
                    ? "scale-110 border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)] shadow-[0_0_12px_rgba(16,185,129,0.35)]"
                    : "border-[var(--edge)] bg-[var(--bg)] text-[var(--fg-3)] hover:border-[var(--line-2)] hover:text-[var(--fg)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.85} />
              </button>

              <span
                style={{
                  left: labelPos.x,
                  top: labelPos.y,
                  transform: `translate(-50%, -50%) rotate(${stage.tilt})`,
                }}
                className={`pointer-events-none absolute font-hand text-[9.5px] leading-none tracking-[0.01em] whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "font-semibold text-[var(--fg)]"
                    : "text-[var(--muted)]"
                }`}
              >
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Hand-drawn Curved Arrow + Handwritten Floating Phrase */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -3, 0] }
        }
        transition={{
          duration: 4.4,
          delay: 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative mt-1 flex flex-col items-center"
      >
        <svg
          width="54"
          height="24"
          viewBox="0 0 54 24"
          fill="none"
          aria-hidden="true"
          className="-mb-1 text-[var(--muted)]"
        >
          <path
            d="M 16 21 C 18 11, 25 6, 33 4"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray="2.5 2"
          />
          <path
            d="M 28.5 2.5 L 34 3.8 L 31 8.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <motion.p
          animate={
            isGlitching && !prefersReducedMotion
              ? {
                  x: [0, -1.5, 1.8, -1, 1.2, 0],
                  y: [0, 0.7, -0.7, 0.4, 0],
                }
              : { x: 0, y: 0 }
          }
          transition={{ duration: 0.3, ease: "easeInOut" }}
          style={
            isGlitching && !prefersReducedMotion
              ? {
                  textShadow:
                    "-1px 0 rgba(239,68,68,0.55), 1px 0 rgba(16,185,129,0.55)",
                }
              : undefined
          }
          className="max-w-[195px] -rotate-[3deg] text-center font-hand text-[14.5px] leading-[1.25] font-semibold tracking-[0.01em] text-[var(--fg)]"
        >
          aaand here we go again.
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
