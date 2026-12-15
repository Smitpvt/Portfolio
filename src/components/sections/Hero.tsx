"use client";

import { ArrowDownRight, Download } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { ProfileIdentity } from "@/components/sections/ProfileIdentity";
import { SITE_CONFIG } from "@/lib/utils";

const roleIndicators = [
  "full stack developer",
  "software engineer",
  "ai & ml graduate",
];

export function Hero() {
  return (
    <section id="home" className="relative px-[var(--pad)] pt-2.5 pb-6 sm:pt-2.5 sm:pb-8">
      {/* Illustrated Profile Identity & Interactive Thought Box */}
      <Reveal delay={0.04} y={8}>
        <ProfileIdentity />
      </Reveal>

      {/* Main Editorial Headline */}
      <div className="mt-3">
        <TextReveal
          as="h1"
          text="I build web apps people actually use."
          className="font-serif-editorial text-[clamp(2.4rem,6vw,3.6rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--fg)]"
        />
      </div>

      {/* Supporting copy */}
      <Reveal delay={0.12}>
        <p className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.68] text-[var(--fg-2)]">
          I&apos;m <b className="font-medium text-[var(--fg)]">Smit Chavan</b>{" "}
          &mdash; a CS grad from Mumbai building full-stack websites,
          dashboards, and AI tools.
        </p>
      </Reveal>

      {/* Role indicators */}
      <Reveal delay={0.16}>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[var(--muted)]">
          {roleIndicators.map((role, idx) => (
            <span key={role} className="inline-flex items-center gap-3">
              <span>{role}</span>
              {idx < roleIndicators.length - 1 && (
                <span className="text-[var(--soft)]" aria-hidden="true">
                  /
                </span>
              )}
            </span>
          ))}
        </div>
      </Reveal>

      {/* Action Pills */}
      <Reveal delay={0.2}>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              document
                .getElementById("work")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="pill !border-[var(--fg)] !bg-[var(--fg)] !text-[var(--bg)] hover:opacity-90"
          >
            <span>Explore My Work</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>

          <a href={SITE_CONFIG.resumePath} download className="pill">
            <Download className="h-3.5 w-3.5" />
            <span>Download R&eacute;sum&eacute;</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
