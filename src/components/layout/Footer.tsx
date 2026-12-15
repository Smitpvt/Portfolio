"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/utils";

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "up this early? go have breakfast first :)";
  if (hour >= 12 && hour < 17) return "shouldn't you be working right now? :)";
  if (hour >= 17 && hour < 21) return "done for the day? go do something fun :)";
  return "up this late? go get some sleep :)";
}

function getISTString(): { time: string; diff: string } {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts: Record<string, string> = {};
  fmt.formatToParts(new Date()).forEach((p) => {
    parts[p.type] = p.value;
  });
  const hour = Number(parts.hour || 0) % 24;
  const time = `${hour % 12 || 12}:${parts.minute || "00"}${
    hour < 12 ? " am" : " pm"
  } · ${(parts.weekday || "").toLowerCase()}`;

  const offsetDiff = 330 + new Date().getTimezoneOffset();
  let diff = "";
  if (offsetDiff !== 0) {
    const abs = Math.abs(offsetDiff);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    diff = `// ${h ? `${h}h` : ""}${m ? `${h ? " " : ""}${m}m` : ""}${
      offsetDiff > 0 ? " ahead" : " behind"
    }`;
  }
  return { time, diff };
}

export function Footer() {
  const [greeting, setGreeting] = useState("you reached the end.");
  const [ist, setIst] = useState<{ time: string; diff: string }>({
    time: "",
    diff: "",
  });

  useEffect(() => {
    setGreeting(getTimeGreeting());
    setIst(getISTString());
    const id = setInterval(() => setIst(getISTString()), 20000);
    return () => clearInterval(id);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="pb-12">
      <div className="band" aria-hidden="true" />

      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2 px-[var(--pad)] pt-7 pb-2">
        <p className="font-serif-editorial text-2xl italic leading-tight text-[var(--fg)]">
          {greeting}
        </p>
        <Link
          href="/#work"
          className="group inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
        >
          <span>explore selected work</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="px-[var(--pad)] pt-4">
        {/* Compact social links on mobile / <1280px */}
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dashed border-[var(--line)] pt-4 xl:hidden">
          <span className="font-mono-tech text-[10.5px] tracking-[0.12em] text-[var(--soft)] uppercase">
            find me online:
          </span>
          <a
            href={SITE_CONFIG.githubPlaceholder}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={SITE_CONFIG.linkedinPlaceholder}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={SITE_CONFIG.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <Twitter className="h-3.5 w-3.5" aria-hidden="true" />
            <span>X</span>
          </a>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Instagram</span>
          </a>
          <a
            href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--line)] pt-4 font-mono-tech text-xs text-[var(--dim)]">
          <span>
            &copy; {currentYear} {SITE_CONFIG.name.toLowerCase()} &middot; mumbai,
            india
          </span>
          {ist.time && (
            <span>
              mumbai: {ist.time} {ist.diff}
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
