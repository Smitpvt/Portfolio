"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import { certifications } from "@/data/certifications";

interface CertificationsFolder3DProps {
  /** "folder": animated 3D folder (desktop sidebar). "compact": small pill button (phones). */
  variant?: "folder" | "compact";
}

export function CertificationsFolder3D({ variant = "folder" }: CertificationsFolder3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const trigger = triggerRef.current;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        return;
      }
      // Keep keyboard focus inside the dialog while it is open
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [isOpen]);

  const scrollCards = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -280 : 280,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      {variant === "compact" ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Open My Certifications (${certifications.length} certificates)`}
          className="pill !px-3 !py-1.5 !text-[12.5px]"
        >
          <Award className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
          <span>My certifications</span>
          <span className="font-mono-tech text-[10.5px] text-[var(--muted)]">
            {String(certifications.length).padStart(2, "0")}
          </span>
          <ArrowUpRight className="h-3 w-3 text-[var(--soft)]" aria-hidden="true" />
        </button>
      ) : (
      <div className="flex flex-col items-center justify-center">
        {/* Interactive 3D Floating Blue Folder Trigger */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          aria-label={`Open My Certifications (${certifications.length} certificates)`}
          className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[var(--fg)]"
        >
          {/* Floating Wrapper */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : isHovered
                  ? { y: -8, rotate: 0 }
                  : { y: [0, -7, 0], rotate: [-0.6, 0.6, -0.6] }
            }
            transition={
              isHovered
                ? { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
            }
            style={{ perspective: "850px" }}
            className="relative h-[102px] w-[128px] sm:h-[112px] sm:w-[142px]"
          >
            {/* 1. Folder Back Cover + Top-Left Tab */}
            <div className="absolute inset-x-0 top-[10px] bottom-0 rounded-[9px] border border-[#1E40AF]/60 bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
              {/* Tab */}
              <div className="absolute -top-[10px] left-0 h-[12px] w-[52px] rounded-t-[7px] border-t border-r border-l border-[#1E40AF]/50 bg-gradient-to-b from-[#3B82F6] to-[#2563EB] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] sm:w-[58px]" />
              {/* Inner dark pocket recess */}
              <div className="mx-1.5 mt-1.5 h-[22px] rounded-t-[4px] bg-[#1E3A8A]/55" />
            </div>

            {/* 2. Emerging Real Certificate Papers */}
            <div className="pointer-events-none absolute inset-x-2 top-[7px] bottom-[20px]">
              {/* Left Certificate Sheet */}
              <motion.div
                animate={{
                  y: isHovered ? -10 : 0,
                  rotate: isHovered ? -8 : -5,
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-[5px] left-[1px] h-[68px] w-[82px] origin-bottom overflow-hidden rounded-[4px] border border-[#E2E8F0] bg-white p-[2px] shadow-[0_2px_5px_rgba(0,0,0,0.14)] sm:h-[74px] sm:w-[90px]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[2px]">
                  <Image
                    src={certifications[2].previewImage}
                    alt=""
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Right Certificate Sheet */}
              <motion.div
                animate={{
                  y: isHovered ? -8 : 2,
                  rotate: isHovered ? 8 : 5,
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-[6px] right-[1px] h-[68px] w-[82px] origin-bottom overflow-hidden rounded-[4px] border border-[#E2E8F0] bg-white p-[2px] shadow-[0_2px_5px_rgba(0,0,0,0.14)] sm:h-[74px] sm:w-[90px]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[2px]">
                  <Image
                    src={certifications[1].previewImage}
                    alt=""
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Center Front Certificate Sheet */}
              <motion.div
                animate={{
                  y: isHovered ? -13 : -2,
                }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 left-1/2 h-[72px] w-[90px] -translate-x-1/2 overflow-hidden rounded-[4px] border border-[#E2E8F0] bg-white p-[2px] shadow-[0_3px_8px_rgba(0,0,0,0.18)] sm:h-[78px] sm:w-[100px]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[2px]">
                  <Image
                    src={certifications[0].previewImage}
                    alt=""
                    fill
                    sizes="110px"
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </div>

            {/* 3. Front Glossy 3D Blue Folder Flap */}
            <motion.div
              animate={{
                rotateX: isHovered ? -16 : -4,
              }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "bottom center" }}
              className="absolute inset-x-0 top-[32px] bottom-0 overflow-hidden rounded-[9px] border border-[#60A5FA]/50 bg-gradient-to-br from-[#60A5FA] via-[#3B82F6] to-[#1D4ED8] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55),inset_0_-2px_6px_rgba(15,23,42,0.28),0_6px_14px_rgba(29,78,216,0.2)] sm:top-[35px]"
            >
              {/* Glossy diagonal sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -left-8 h-[140%] w-[65%] rotate-12 bg-gradient-to-r from-white/25 via-white/10 to-transparent"
              />
              {/* Subtle embossed horizontal crease */}
              <div
                aria-hidden="true"
                className="mx-2.5 mt-2 h-px bg-white/25 shadow-[0_1px_0_rgba(15,23,42,0.16)]"
              />
              {/* Subtle bottom-right badge inside folder */}
              <div className="absolute right-2.5 bottom-2 flex items-center gap-1">
                <span className="h-1 w-1 rounded-full bg-white/75" />
                <span className="font-mono-tech text-[8.5px] tracking-[0.14em] text-white/90">
                  0{certifications.length}
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Dynamic Soft Ground Shadow */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : isHovered
                  ? { scaleX: 0.88, opacity: 0.14 }
                  : { scaleX: [1, 0.9, 1], opacity: [0.22, 0.13, 0.22] }
            }
            transition={
              isHovered
                ? { duration: 0.28 }
                : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
            }
            className="mt-2 h-2.5 w-[96px] rounded-full bg-[#171717]/30 blur-[4px] sm:w-[110px]"
          />

          {/* Subtle Editorial Label */}
          <div className="mt-1.5 text-center">
            <p className="font-mono-tech text-[9.5px] font-medium tracking-[0.14em] text-[var(--fg)] uppercase">
              MY CERTIFICATIONS
            </p>
            <p className="mt-0.5 font-mono-tech text-[9px] text-[var(--muted)] transition-colors group-hover:text-[var(--fg)]">
              {certifications.length} certificates &middot; click to open
            </p>
          </div>
        </button>
      </div>
      )}

      {/* Clean White Certifications Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="My Certifications"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.97, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 10 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              ref={panelRef}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[840px] overflow-y-auto rounded-[14px] border border-[var(--line)] bg-[var(--card)] p-5 text-[var(--fg)] shadow-2xl sm:p-7"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-dashed border-[var(--line)] pb-4">
                <div>
                  <p className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[var(--muted)] uppercase">
                    MY CERTIFICATIONS ({certifications.length})
                  </p>
                  <h3 className="mt-1 font-serif-editorial text-2xl leading-tight text-[var(--fg)] sm:text-3xl">
                    Verified Certificates
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden items-center gap-1.5 sm:flex">
                    <button
                      type="button"
                      onClick={() => scrollCards("left")}
                      aria-label="Scroll certificates left"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollCards("right")}
                      aria-label="Scroll certificates right"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close certifications modal"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Horizontal Certificate Cards */}
              <div
                ref={scrollRef}
                className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
              >
                {certifications.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex w-[250px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--bg)] transition-colors hover:border-[var(--muted)] sm:w-[270px]"
                  >
                    {/* Actual Landscape Certificate Thumbnail */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--hover)]">
                      <Image
                        src={cert.previewImage}
                        alt={cert.title}
                        fill
                        sizes="280px"
                        className="object-cover"
                      />
                    </div>

                    {/* Details + View Certificate Action */}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h4 className="text-[14px] leading-snug font-medium text-[var(--fg)]">
                          {cert.title}
                        </h4>
                        <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--muted)]">
                          {cert.issuer}
                        </p>
                        {cert.date && (
                          <p className="mt-1 font-mono-tech text-[11px] text-[var(--muted)]">
                            {cert.date}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 border-t border-dashed border-[var(--line)] pt-3">
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] font-medium text-[var(--fg)] transition-colors hover:text-[#2563EB]"
                        >
                          <span>View Certificate</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
