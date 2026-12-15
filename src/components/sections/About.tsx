import { Reveal } from "@/components/animations/Reveal";
import { CertificationsFolder3D } from "@/components/sections/CertificationsFolder3D";

const ABOUT_PARAGRAPHS = [
  "I'm a Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning, with a strong interest in full-stack development and building products from the ground up.",
  "I've worked on real-world projects for businesses, taking ideas beyond just interfaces — developing backend systems, integrating databases, building admin dashboards, implementing business logic, and bringing applications to life.",
  "I enjoy the process of turning an idea into something people can actually use. Whether it's a business website, a custom management system, or an application with a more complex workflow, I like understanding the problem before deciding how to build the solution.",
  "Outside development, I'm exploring AI integrations, automation, and SaaS products, with a long-term interest in building products of my own.",
];

export function About() {
  return (
    <>
      <div className="band" aria-hidden="true" />
      <section id="about" className="sec">
        <header className="sec-head wide-line">
          <h2>about</h2>
          <span className="sec-meta">01 / A LITTLE ABOUT ME</span>
        </header>

        <div className="sec-body">
          {/* 1. Editorial Lead Statement & Readable Prose */}
          <Reveal>
            <h3 className="font-serif-editorial max-w-[26ch] text-[25px] leading-[1.2] tracking-[-0.015em] text-[var(--fg)] sm:max-w-none sm:text-[27px]">
              I like building things that solve actual problems.
            </h3>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-4 max-w-[72ch] space-y-3 text-[14.5px] leading-[1.65] text-[var(--fg-2)]">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                // Phones get the first two paragraphs; the rest from sm up
                <p
                  key={index}
                  className={index >= 2 ? "hidden text-pretty sm:block" : "text-pretty"}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* 2. One compact facts row: education | based in + interests */}
          <Reveal delay={0.12}>
            <div className="mt-6 grid gap-6 border-t border-dashed border-[var(--line)] pt-5 sm:grid-cols-12 sm:gap-8">
              <div className="sm:col-span-8">
                <p className="mb-2.5 font-mono-tech text-[10.5px] tracking-[0.14em] text-[var(--soft)] uppercase">
                  EDUCATION
                </p>
                <div className="flex items-start gap-3.5">
                  <span className="font-serif-editorial text-[24px] leading-none tracking-[-0.01em] text-[var(--fg)]">
                    2026
                  </span>
                  <div className="border-l border-dashed border-[var(--line-2)] pl-3.5">
                    <p className="text-[14.5px] leading-snug font-medium text-[var(--fg)]">
                      B.E. &mdash; Computer Science &amp; Engineering (AI &amp;
                      ML)
                    </p>
                    <p className="mt-1 text-[13.5px] text-[var(--fg-2)]">
                      VIVA Institute of Technology, Virar
                    </p>
                    <p className="mt-1 font-mono-tech text-[11.5px] text-[var(--muted)]">
                      Graduated &middot; CGPI 7.62
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 sm:col-span-4">
                <div>
                  <p className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[var(--soft)] uppercase">
                    BASED IN
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--fg)]">
                    Mumbai, Maharashtra, India
                  </p>
                </div>
                <div className="hidden sm:block">
                  <p className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[var(--soft)] uppercase">
                    CURRENTLY INTERESTED IN
                  </p>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[var(--fg-2)]">
                    Full-Stack &middot; AI Integration &middot; Product
                    Engineering &middot; Automation &middot; SaaS
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* <1280px: small certifications button (desktop uses the folder in the left sidebar) */}
          <div className="mt-5 xl:hidden">
            <CertificationsFolder3D variant="compact" />
          </div>
        </div>
      </section>
    </>
  );
}
