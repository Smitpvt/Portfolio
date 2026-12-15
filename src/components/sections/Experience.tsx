import { Reveal } from "@/components/animations/Reveal";
import { experienceList } from "@/data/experience";

export function Experience() {
  return (
    <>
      <div className="band" aria-hidden="true" />
      <section id="experience" className="sec">
        <header className="sec-head wide-line items-baseline">
          <h2>experience</h2>
          <span className="sec-meta opacity-75">
            04 / building beyond tutorials
          </span>
        </header>

        <div className="sec-body">
          {experienceList.map((item) => {
            const leftResponsibilities = item.responsibilities.filter(
              (_, idx) => idx % 2 === 0,
            );
            const rightResponsibilities = item.responsibilities.filter(
              (_, idx) => idx % 2 === 1,
            );

            return (
              <Reveal key={item.role}>
                <article>
                  {/* Job Header */}
                  <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[var(--fg)]">
                          {item.role}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] bg-[var(--card)]/80 px-2.5 py-[2px] font-mono-tech text-[10.5px] tracking-[0.03em] text-[var(--fg-2)]">
                          <span className="live-dot" aria-hidden="true" />
                          working
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono-tech text-[11.5px] text-[var(--muted)]">
                        {item.location}
                      </p>
                    </div>

                    <p className="shrink-0 font-mono-tech text-[11.5px] text-[var(--muted)] sm:text-right">
                      {item.period}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="mt-3.5 max-w-[60ch] text-[15px] leading-[1.7] text-[var(--fg-2)]">
                    {item.summary}
                  </p>

                  {/* Two-Column Responsibilities */}
                  <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                    <ul className="space-y-2">
                      {leftResponsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[var(--fg-2)]"
                        >
                          <span
                            className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]/80"
                            aria-hidden="true"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="space-y-2">
                      {rightResponsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[var(--fg-2)]"
                        >
                          <span
                            className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]/80"
                            aria-hidden="true"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
