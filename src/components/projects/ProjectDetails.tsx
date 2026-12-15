import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { Project } from "@/data/projects";

interface ProjectDetailsProps {
  project: Project;
  nextProject?: Project;
}

export function ProjectDetails({ project, nextProject }: ProjectDetailsProps) {
  return (
    <article>
      {/* Page Head */}
      <section className="px-[var(--pad)] pt-8 pb-7">
        <Reveal y={8}>
          <p className="font-mono-tech text-xs text-[var(--muted)]">
            <Link href="/" className="transition-colors hover:text-[var(--fg)]">
              home
            </Link>{" "}
            &nbsp;/&nbsp;{" "}
            <Link
              href="/#work"
              className="transition-colors hover:text-[var(--fg)]"
            >
              work
            </Link>{" "}
            &nbsp;/&nbsp; {project.number}
          </p>

          <h1 className="mt-4 font-serif-editorial text-[clamp(2.2rem,5vw,3.2rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--fg)]">
            {project.title}
          </h1>

          <p className="mt-3 text-[15.5px] leading-[1.7] text-[var(--fg-2)]">
            {project.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="pill !border-[var(--fg)] !bg-[var(--fg)] !text-[var(--bg)] hover:opacity-90"
            >
              <span>visit {project.websiteLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <Link href="/#work" className="pill">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>back to work</span>
            </Link>
          </div>
        </Reveal>
      </section>

      <div className="band" aria-hidden="true" />

      {/* Preview */}
      <section className="px-[var(--pad)] py-7">
        <Reveal>
          <div className="overflow-hidden rounded-[10px] border border-[var(--line-2)] bg-[var(--card)]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 760px) 100vw, 672px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Metadata Rows */}
        <dl className="rows mt-7 border-t border-dashed border-[var(--line)]">
          <div>
            <dt>industry</dt>
            <dd>{project.industry}</dd>
          </div>
          {project.location && (
            <div>
              <dt>location</dt>
              <dd>{project.location}</dd>
            </div>
          )}
          <div>
            <dt>contribution</dt>
            <dd>
              {project.contribution}
              {project.collaborationNote ? ` ${project.collaborationNote}` : ""}
            </dd>
          </div>
          {project.technologies.length > 0 && (
            <div>
              <dt>stack</dt>
              <dd className="flex flex-wrap gap-1.5 pt-0.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[7px] border border-[var(--edge)] bg-[var(--card)] px-2.5 py-0.5 font-mono-tech text-[12px] text-[var(--fg-2)]"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </section>

      <div className="band" aria-hidden="true" />

      {/* Overview & Features */}
      <section className="sec">
        <header className="sec-head wide-line">
          <h2>overview &amp; features</h2>
          <span className="sec-meta">{project.number} / details</span>
        </header>

        <div className="sec-body prose">
          {project.overview.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}

          {project.contextNote && (
            <p className="quote-line">{project.contextNote}</p>
          )}

          <h3 className="mt-7 mb-3 font-mono-tech text-xs tracking-wider text-[var(--muted)] uppercase">
            Key Features
          </h3>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-[14.5px] text-[var(--fg-2)]"
              >
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--muted)]"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {project.designDirection && project.designDirection.length > 0 && (
            <>
              <h3 className="mt-7 mb-3 font-mono-tech text-xs tracking-wider text-[var(--muted)] uppercase">
                Design Direction
              </h3>
              <ul className="space-y-2">
                {project.designDirection.map((dir) => (
                  <li
                    key={dir}
                    className="flex items-start gap-2.5 text-[14.5px] text-[var(--fg-2)]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted)]"
                      aria-hidden="true"
                    />
                    <span>{dir}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      {nextProject && (
        <>
          <div className="band" aria-hidden="true" />
          <section className="px-[var(--pad)] py-7">
            <p className="font-mono-tech text-xs text-[var(--muted)]">
              next case study
            </p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-2 flex items-center justify-between rounded-[10px] border border-[var(--edge)] bg-[var(--card)] p-5 transition-colors hover:border-[var(--line-2)] hover:bg-[var(--hover)]"
            >
              <div>
                <span className="font-mono-tech text-xs text-[var(--soft)]">
                  {nextProject.number} / {nextProject.industry.toLowerCase()}
                </span>
                <h3 className="mt-0.5 font-serif-editorial text-2xl text-[var(--fg)]">
                  {nextProject.title}
                </h3>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
            </Link>
          </section>
        </>
      )}
    </article>
  );
}
