import { ArrowUpRight, GitMerge } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { openSourceContributions } from "@/data/openSource";

const focusRing =
  "rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]";

export function OpenSource() {
  return (
    <>
      <div className="band" aria-hidden="true" />
      <section id="open-source" className="sec">
        <header className="sec-head wide-line items-baseline">
          <h2>open source</h2>
          <span className="sec-meta opacity-75">05 / merged upstream</span>
        </header>

        <div className="sec-body">
          {/* Phones: swipeable row with snap (like the projects); sm+: two columns */}
          <ul
            role="list"
            aria-label="Open source contributions"
            className="no-scrollbar -mx-[var(--pad)] flex snap-x snap-mandatory scroll-px-[var(--pad)] gap-3.5 overflow-x-auto px-[var(--pad)] pt-1 pb-3 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:p-0"
          >
            {openSourceContributions.map((item, idx) => (
              <li
                key={item.project}
                className="flex w-[86%] shrink-0 snap-start sm:w-auto"
              >
                <Reveal delay={idx * 0.06} className="flex w-full">
                  <article className="flex w-full flex-col rounded-[12px] border border-[var(--edge)] bg-[var(--card)]/70 p-4 sm:p-5">
                    {/* Name + merged pill */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[var(--fg)]">
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`underline-offset-4 hover:underline ${focusRing}`}
                        >
                          {item.project}
                        </a>
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] bg-[var(--card)]/80 px-2.5 py-[2px] font-mono-tech text-[10.5px] tracking-[0.03em] text-[var(--fg-2)]">
                        <GitMerge
                          className="h-3 w-3 text-[var(--live)]"
                          aria-hidden="true"
                        />
                        merged
                      </span>
                    </div>

                    <p className="mt-0.5 font-mono-tech text-[11.5px] text-[var(--muted)]">
                      <time dateTime={item.dateTime}>{item.date}</time>
                      {" · "}
                      {item.license}
                    </p>

                    {/* One line about the project */}
                    <p className="mt-3 text-[14px] leading-[1.6] text-[var(--fg-2)]">
                      {item.about}
                    </p>

                    {/* The merged change and what I did */}
                    <p className="mt-3 font-mono-tech text-[11px] break-words text-[var(--fg)]">
                      {item.changeTitle}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {item.highlights.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[var(--fg-2)]"
                        >
                          <span
                            className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]/80"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech + links, pinned to the bottom so both cards line up */}
                    <div className="mt-auto pt-4">
                      <ul
                        aria-label="Tech used"
                        className="flex flex-wrap gap-1.5"
                      >
                        {item.tech.map((t) => (
                          <li
                            key={t}
                            className="rounded-md border border-[var(--edge)] bg-[var(--card)]/80 px-2 py-0.5 text-[12px] leading-[1.6] text-[var(--fg-2)]"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-dashed border-[var(--line)] pt-3">
                        {item.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${item.project}: view ${link.label} on GitHub (opens in a new tab)`}
                            className={`group inline-flex items-center gap-1 font-mono-tech text-[11.5px] text-[var(--fg-2)] transition-colors hover:text-[var(--fg)] ${focusRing}`}
                          >
                            view {link.label}
                            <ArrowUpRight
                              className="h-3 w-3 text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <p
            aria-hidden="true"
            className="mt-1 font-hand text-[13px] text-[var(--muted)] sm:hidden"
          >
            swipe for more &rarr;
          </p>
        </div>
      </section>
    </>
  );
}
