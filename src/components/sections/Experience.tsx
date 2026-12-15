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
                        {item.location} &middot; {item.period}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-3 max-w-[60ch] text-[14.5px] leading-[1.65] text-[var(--fg-2)] sm:text-[15px]">
                    {item.summary}
                  </p>

                  {/* Responsibilities as two compact tag groups */}
                  <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] sm:gap-6">
                    {item.responsibilityGroups.map((group) => (
                      <div key={group.title}>
                        <p className="mb-2 font-mono-tech text-[10.5px] tracking-[0.14em] text-[var(--soft)] uppercase">
                          {group.title}
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {group.items.map((resp) => (
                            <li
                              key={resp}
                              className="rounded-md border border-[var(--edge)] bg-[var(--card)]/80 px-2 py-0.5 text-[12.5px] leading-[1.6] text-[var(--fg-2)]"
                            >
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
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
