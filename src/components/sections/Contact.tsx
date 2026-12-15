"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Send } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SITE_CONFIG, cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SendStatus = "idle" | "sending" | "sent" | "mailto" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SendStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  // Honeypot field: hidden from people, bots tend to fill it
  const [company, setCompany] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.emailPlaceholder);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = "Required";
    if (!form.email.trim()) {
      nextErrors.email = "Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Invalid email";
    }
    if (!form.subject.trim()) nextErrors.subject = "Required";
    if (form.message.trim().length < 10) {
      nextErrors.message = "At least 10 characters.";
    }
    return nextErrors;
  };

  const openMailtoFallback = () => {
    const mailtoSubject = encodeURIComponent(form.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    );
    window.location.href = `mailto:${SITE_CONFIG.emailPlaceholder}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("sending");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, company }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        fallback?: boolean;
      };

      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", subject: "", message: "" });
        return;
      }

      // Sending isn't set up (or the provider failed): hand off to the mail app
      if (data.fallback) {
        setStatus("mailto");
        openMailtoFallback();
        return;
      }

      setStatus("error");
      setStatusMessage(data.error || "Something went wrong. Please email me directly.");
    } catch {
      setStatus("error");
      setStatusMessage("Network error. Please try again or email me directly.");
    }
  };

  return (
    <>
      <div className="band" aria-hidden="true" />
      <section id="contact" className="sec">
        <header className="sec-head wide-line">
          <h2>say hi</h2>
          <span className="sec-meta">06 / get in touch</span>
        </header>

        <div className="sec-body">
          <Reveal>
            <div className="rounded-[12px] border border-[var(--edge)] bg-[var(--card)]/70 p-5 sm:p-6">
              {/* Top Bar: Intro + Open to work */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[14.5px] text-[var(--fg-2)]">
                  Have an idea, project, or role in mind? Drop a note or reach
                  out directly.
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] bg-[var(--bg)]/80 px-2.5 py-0.5 font-mono-tech text-[10.5px] text-[var(--fg-2)]">
                  <span className="live-dot" aria-hidden="true" />
                  open to work
                </span>
              </div>

              {/* Email + Social Links */}
              <div className="mt-4 flex flex-col items-start gap-3 border-b border-dashed border-[var(--line)] pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
                    className="border-b border-[var(--line-2)] text-[19px] leading-[1.25] font-medium tracking-[-0.02em] break-all text-[var(--fg)] transition-colors hover:border-[var(--fg)] sm:text-[24px]"
                  >
                    {SITE_CONFIG.emailPlaceholder}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email"
                    className={cn(
                      "inline-flex h-[30px] items-center gap-1.5 rounded-[7px] border border-[var(--edge)] bg-[var(--bg)] px-2.5 font-mono-tech text-[11px] text-[var(--muted)] transition-all hover:border-[var(--line-2)] hover:text-[var(--fg)] active:scale-95",
                      copied && "border-[var(--fg)] text-[var(--fg)]",
                    )}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <a
                    href={SITE_CONFIG.githubPlaceholder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill !px-3 !py-1 !text-[12px]"
                  >
                    <span>github</span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--soft)]" />
                  </a>
                  <a
                    href={SITE_CONFIG.linkedinPlaceholder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill !px-3 !py-1 !text-[12px]"
                  >
                    <span>linkedin</span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--soft)]" />
                  </a>
                  <a
                    href={SITE_CONFIG.resumePath}
                    download
                    className="pill !px-3 !py-1 !text-[12px]"
                  >
                    <Download className="h-3 w-3 text-[var(--muted)]" />
                    <span>r&eacute;sum&eacute;</span>
                  </a>
                </div>
              </div>

              {/* Balanced Form inside the same box */}
              <form onSubmit={handleSubmit} noValidate className="mt-4">
                {/* Honeypot (visually hidden, skipped by keyboard and screen readers) */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                {/* 2-Column Name & Email Row */}
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech text-[10.5px] tracking-[0.06em] text-[var(--muted)] uppercase"
                    >
                      name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-[8px] border border-[var(--line-2)] bg-[var(--bg)] px-3 py-2 text-[13.5px] text-[var(--fg)] placeholder:text-[var(--soft)] focus:border-[var(--fg)] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 font-mono-tech text-[10.5px] text-[#dc2626]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech text-[10.5px] tracking-[0.06em] text-[var(--muted)] uppercase"
                    >
                      email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-[8px] border border-[var(--line-2)] bg-[var(--bg)] px-3 py-2 text-[13.5px] text-[var(--fg)] placeholder:text-[var(--soft)] focus:border-[var(--fg)] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 font-mono-tech text-[10.5px] text-[#dc2626]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Full-Width Subject */}
                <div className="mt-3.5">
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-tech text-[10.5px] tracking-[0.06em] text-[var(--muted)] uppercase"
                  >
                    subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        subject: e.target.value,
                      }))
                    }
                    placeholder="Project inquiry, collaboration, or role"
                    className="mt-1.5 w-full rounded-[8px] border border-[var(--line-2)] bg-[var(--bg)] px-3 py-2 text-[13.5px] text-[var(--fg)] placeholder:text-[var(--soft)] focus:border-[var(--fg)] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1 font-mono-tech text-[10.5px] text-[#dc2626]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="mt-3.5">
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech text-[10.5px] tracking-[0.06em] text-[var(--muted)] uppercase"
                  >
                    message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me a little about what you're building..."
                    className="mt-1.5 w-full resize-y rounded-[8px] border border-[var(--line-2)] bg-[var(--bg)] px-3 py-2 text-[13.5px] text-[var(--fg)] placeholder:text-[var(--soft)] focus:border-[var(--fg)] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 font-mono-tech text-[10.5px] text-[#dc2626]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    aria-busy={status === "sending"}
                    className="pill !border-[var(--fg)] !bg-[var(--fg)] !px-4 !py-1.5 !text-[13px] !text-[var(--bg)] hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
                  >
                    <span>{status === "sending" ? "sending…" : "send message"}</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-hand text-[13px] text-[var(--muted)]">
                    usually reply within 24h.
                  </span>
                </div>

                <div role="status" aria-live="polite">
                  {status === "sent" && (
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--fg-2)]">
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      Sent! Thanks for reaching out, I&apos;ll get back to you soon.
                    </p>
                  )}
                  {status === "mailto" && (
                    <p className="mt-3 rounded-[7px] border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--fg-2)]">
                      Opening your email app. If nothing happens, write to{" "}
                      <span className="font-medium text-[var(--fg)]">
                        {SITE_CONFIG.emailPlaceholder}
                      </span>
                      .
                    </p>
                  )}
                  {status === "error" && (
                    <p className="mt-3 rounded-[7px] border border-[#dc2626]/30 bg-[var(--bg)] px-3 py-2 text-xs text-[#dc2626]">
                      {statusMessage}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
