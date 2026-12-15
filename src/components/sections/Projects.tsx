import { ProjectFolderCard } from "@/components/projects/ProjectFolderCard";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <>
      <div className="band" aria-hidden="true" />
      <section id="work" className="sec">
        <header className="sec-head wide-line">
          <h2>The Build Archive</h2>
          <span className="sec-meta">03 / 04 projects</span>
        </header>

        <div className="sec-body">
          {/* Phones: swipeable row with snap; sm+: 2×2 grid */}
          <div
            role="list"
            aria-label="Projects"
            className="no-scrollbar -mx-[var(--pad)] flex snap-x snap-mandatory scroll-px-[var(--pad)] gap-3.5 overflow-x-auto px-[var(--pad)] pt-1 pb-3 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:p-0"
          >
            {projects.map((project) => (
              <div
                key={project.slug}
                role="listitem"
                className="w-[86%] shrink-0 snap-start sm:w-auto"
              >
                <ProjectFolderCard project={project} />
              </div>
            ))}
          </div>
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
