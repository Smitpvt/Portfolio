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
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectFolderCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
