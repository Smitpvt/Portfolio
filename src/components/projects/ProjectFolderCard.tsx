"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  Package,
  Plane,
  UtensilsCrossed,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { TechIcon } from "@/components/sections/ToolkitIcons";
import type { Project } from "@/data/projects";

interface ProjectFolderCardProps {
  project: Project;
}

const PREVIEW_TECH_DISPLAY: Record<string, { icon: string; label: string }> = {
  "React.js": { icon: "React.js", label: "React" },
  "Tailwind CSS": { icon: "Tailwind CSS", label: "Tailwind" },
  "Node.js": { icon: "Node.js", label: "Node.js" },
  "Express.js": { icon: "Express.js", label: "Express" },
  "MongoDB Atlas": { icon: "MongoDB", label: "MongoDB" },
  "Framer Motion": { icon: "Framer Motion", label: "Motion" },
  PostgreSQL: { icon: "PostgreSQL", label: "Postgres" },
  Vercel: { icon: "Vercel", label: "Vercel" },
};

function ProjectBadgeIcon({ slug }: { slug: string }) {
  switch (slug) {
    case "renuka-tours-and-travels":
      return <Plane className="h-3.5 w-3.5" strokeWidth={1.7} />;
    case "mhatre-traders":
      return <Package className="h-3.5 w-3.5" strokeWidth={1.7} />;
    case "natyasastra-gurukulam":
      return <Landmark className="h-3.5 w-3.5" strokeWidth={1.7} />;
    case "sampann-resort-and-restaurant":
      return <UtensilsCrossed className="h-3.5 w-3.5" strokeWidth={1.7} />;
    default:
      return <Plane className="h-3.5 w-3.5" strokeWidth={1.7} />;
  }
}

export function ProjectFolderCard({ project }: ProjectFolderCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const rawTechs =
    project.technologies.length > 0
      ? project.technologies
      : ["React.js", "Vercel"];

  const displayTechs = rawTechs
    .slice(0, 2)
    .map((t) => PREVIEW_TECH_DISPLAY[t] ?? { icon: t, label: t });

  return (
    <motion.article
      data-cursor="project"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full w-full flex-col pt-[22px] transition-transform duration-300 ease-out hover:-translate-y-1"
    >
      {/* Folder Top Tab */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 z-10 flex h-[23px] w-[72px] items-center rounded-t-[9px] border border-b-0 border-[var(--line-2)] bg-[var(--card)] px-3"
      >
        <span className="font-mono-tech text-[10px] tracking-[0.06em] text-[var(--fg-2)]">
          {project.number}
        </span>
      </div>

      {/* Folder Body */}
      <div className="relative flex flex-1 flex-col justify-between rounded-tr-[13px] rounded-b-[13px] rounded-tl-none border border-[var(--line-2)] bg-[var(--card)] p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-[box-shadow,border-color] duration-300 group-hover:border-[var(--soft)] group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.07)] dark:shadow-none dark:group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
        <div>
          {/* Header Row */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--hover)] text-[var(--fg-2)]">
                <ProjectBadgeIcon slug={project.slug} />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif-editorial text-[19px] leading-[1.15] font-normal text-pretty text-[var(--fg)] sm:truncate">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-opacity hover:opacity-75"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-0.5 truncate text-[11px] text-[var(--muted)]">
                  {project.industry}
                </p>
              </div>
            </div>

            {/* Live site (new tab); the case study is reached via title, image and "View Project" */}
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              title={project.websiteLabel}
              aria-label={`Visit ${project.websiteLabel} (opens in a new tab)`}
              className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--hover)] py-0.5 pr-1.5 pl-2 font-mono-tech text-[10px] tracking-[0.06em] text-[var(--fg-2)] transition-colors duration-200 hover:border-[var(--fg)] hover:text-[var(--fg)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--live)]" aria-hidden="true" />
              <span>live</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          {/* Website Screenshot Preview */}
          <Link
            href={`/projects/${project.slug}`}
            className="mt-3 block overflow-hidden rounded-[8px] border border-[var(--line)] bg-[var(--hover)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 320px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
            </div>
          </Link>
        </div>

        {/* Footer: Tech Logos + View Project Link */}
        <div className="mt-3 flex items-center justify-between gap-2 pt-0.5">
          <div className="flex min-w-0 items-center gap-1.5">
            {displayTechs.map((tech) => (
              <span
                key={tech.label}
                className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--line)] bg-[var(--hover)] px-1.5 py-0.5 text-[10.5px] font-medium text-[var(--fg-2)]"
              >
                <TechIcon name={tech.icon} />
                <span>{tech.label}</span>
              </span>
            ))}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="group/link inline-flex shrink-0 items-center gap-0.5 border-b border-[var(--line-2)] pb-[1px] text-[11px] font-medium tracking-[-0.01em] whitespace-nowrap text-[var(--fg-2)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
          >
            <span>View Project</span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              strokeWidth={1.7}
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
