"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PublicNote {
  id: string;
  text: string;
  createdAt: string;
}

interface VisitorThoughtBoardProps {
  variant?: "sidebar" | "inline";
}

const MAX_LEN = 120;

export function VisitorThoughtBoard({
  variant = "sidebar",
}: VisitorThoughtBoardProps) {
  const [notes, setNotes] = useState<PublicNote[]>([]);
  const [configured, setConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    msg: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadNotes() {
      try {
        const res = await fetch("/api/notes", { cache: "no-store" });
        const raw = await res.text();
        if (!raw) return;
        const data = JSON.parse(raw) as {
          configured?: boolean;
          notes?: PublicNote[];
        };
        if (cancelled) return;
        setConfigured(Boolean(data.configured));
        if (Array.isArray(data.notes)) {
          setNotes(data.notes);
        }
      } catch {
        // Ignore transient load error
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadNotes();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (trimmed.length < 2) {
      setFeedback({ type: "err", msg: "Write at least 2 characters." });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const visitorId =
        typeof window !== "undefined"
          ? localStorage.getItem("sc_anonymous_vid") || undefined
          : undefined;

      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed, website, visitorId }),
      });

      const raw = await res.text();
      const data = raw
        ? (JSON.parse(raw) as {
            configured?: boolean;
            note?: PublicNote | null;
            message?: string;
            error?: string;
          })
        : {};

      if (!res.ok) {
        if (data.configured === false) setConfigured(false);
        setFeedback({
          type: "err",
          msg: data.error || "Could not save note.",
        });
        return;
      }

      setText("");
      if (data.note) {
        setNotes((prev) => [data.note!, ...prev].slice(0, 6));
      }
      setFeedback({
        type: "ok",
        msg: data.message || "Note pinned!",
      });
    } catch {
      setFeedback({ type: "err", msg: "Network error. Try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const visibleNotes = variant === "sidebar" ? notes.slice(0, 3) : notes.slice(0, 4);

  // Hide the board entirely when note storage isn't set up (e.g. no Upstash in production)
  if (!configured) return null;

  const board = (
    <div className="w-full">
      <p className="font-hand text-[15px] leading-snug text-[var(--fg-2)]">
        A little note from you?
      </p>

      <form onSubmit={handleSubmit} className="mt-2">
        {/* Hidden honeypot field */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="rounded-[8px] border border-[var(--line-2)] bg-[var(--card)] p-2 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
          <textarea
            rows={2}
            maxLength={MAX_LEN}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Leave a short thought or hello..."
            disabled={submitting}
            aria-label="Leave a short visitor note"
            className="w-full resize-none bg-transparent text-[12px] leading-relaxed text-[var(--fg)] placeholder:text-[var(--soft)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div className="mt-1 flex items-center justify-between border-t border-dashed border-[var(--line)] pt-1.5">
            <span className="font-mono-tech text-[10px] text-[var(--soft)]">
              {text.length}/{MAX_LEN}
            </span>

            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex items-center gap-1 font-mono-tech text-[10.5px] text-[var(--fg-2)] transition-colors hover:text-[var(--fg)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>{submitting ? "Saving..." : "Leave a note"}</span>
              <ArrowUpRight className="h-2.5 w-2.5 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {feedback && (
          <p
            role="status"
            className={cn(
              "mt-1.5 font-mono-tech text-[10px]",
              feedback.type === "err" ? "text-[#dc2626]" : "text-[var(--muted)]"
            )}
          >
            {feedback.msg}
          </p>
        )}
      </form>

      {/* Pinned Paper Notes */}
      {!loading && visibleNotes.length > 0 && (
        <ul
          className={cn(
            "mt-3",
            variant === "sidebar"
              ? "space-y-2.5"
              : "grid gap-2.5 sm:grid-cols-2"
          )}
        >
          {visibleNotes.map((note, idx) => (
            <li
              key={note.id}
              className={cn(
                "relative rounded-[6px] border border-[var(--line-2)] bg-[var(--card)] px-2.5 py-2 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-transform",
                idx % 2 === 0 ? "-rotate-[1deg]" : "rotate-[1deg]"
              )}
            >
              {/* Tiny push-pin dot */}
              <span
                aria-hidden="true"
                className="absolute -top-1 left-3 h-2 w-2 rounded-full border border-[var(--line-2)] bg-[#E63225]/80"
              />
              <p className="font-hand text-[12.5px] leading-snug break-words text-[var(--fg-2)]">
                {note.text}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  if (variant === "sidebar") return board;

  return (
    <>
      <div className="band" aria-hidden="true" />
      <section aria-label="Visitor Thought Board" className="sec">
        <div className="sec-body">{board}</div>
      </section>
    </>
  );
}
