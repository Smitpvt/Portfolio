import { Reveal } from "@/components/animations/Reveal";
import { BrainstormWhiteboard } from "@/components/sections/BrainstormWhiteboard";

export function Exploring() {
  return (
    <>
      <div className="band" aria-hidden="true" />
      <section id="exploring" className="sec">
        <header className="sec-head wide-line">
          <h2>beyond the stack</h2>
          <span className="sec-meta">05 / always learning</span>
        </header>

        <div className="sec-body">
          <Reveal>
            <p className="mb-5 text-[15px] text-[var(--fg-2)]">
              Always learning. Always building &mdash; areas I&apos;m actively
              exploring alongside client work.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <BrainstormWhiteboard />
          </Reveal>
        </div>
      </section>
    </>
  );
}
