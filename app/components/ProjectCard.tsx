"use client";

import type { Project } from "@/lib/projects";
import { LearnMoreChevron, TiltSurface } from "./motion/primitives";
import { TransitionLink } from "./motion/page-transition";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const formattedYear = project.timestamp
    ? new Date(project.timestamp).getFullYear()
    : null;

  return (
    <TiltSurface className="h-full" maxTilt={6}>
      <article className="moon-surface moon-surface-hover group flex h-full flex-col justify-between rounded-3xl p-6">
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#A19E99]">
              {project.featured ? "Featured Case Study" : "Project"}
            </span>
            {formattedYear && (
              <span className="font-mono text-xs text-[#8F94A0]">
                {formattedYear}
              </span>
            )}
          </div>

          <h3 className="mb-2.5 font-[family-name:var(--font-outfit)] text-xl font-semibold tracking-tight text-[#F4F0E8] transition-colors group-hover:text-[#E2D8C7]">
            {project.slug ? (
              <TransitionLink href={`/projects/${project.slug}`} className="focus:outline-none">
                {project.title}
              </TransitionLink>
            ) : (
              project.title
            )}
          </h3>

          <p className="mb-5 text-sm leading-relaxed text-[#C2BEB6]">
            {project.description}
          </p>
        </div>

        <div>
          {project.techStack.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/45 px-2.5 py-1 font-mono text-[11px] text-[#E2D8C7]/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 border-t border-[#E2D8C7]/10 pt-4 text-xs font-medium">
            {project.slug && (
              <TransitionLink
                href={`/projects/${project.slug}`}
                className="t-learn text-[#E2D8C7] transition-colors hover:text-white"
              >
                <span>Read Case Study</span>
                <LearnMoreChevron />
              </TransitionLink>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A19E99] transition-colors hover:text-[#E2D8C7]"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A19E99] transition-colors hover:text-[#E2D8C7]"
              >
                Live <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltSurface>
  );
}
