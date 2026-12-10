import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/projects";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Projects — Hojin Ryoo`,
    description: project.description,
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const formattedDate = project.timestamp
    ? new Date(project.timestamp).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <article className="mx-auto max-w-4xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
      <Link
        href="/projects"
        className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/15 bg-[#222836]/60 px-4 py-1.5 font-mono text-xs text-[#E2D8C7] backdrop-blur-md transition-colors hover:border-[#E2D8C7]/35 hover:text-white"
      >
        ← Back to Projects
      </Link>

      <div className="moon-surface rounded-[32px] p-6 sm:p-10">
        <header className="mb-10 border-b border-[#E2D8C7]/12 pb-8">
          <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs text-[#A19E99]">
            <span>Case Study</span>
            {formattedDate && (
              <>
                <span>·</span>
                <time dateTime={project.timestamp}>{formattedDate}</time>
              </>
            )}
          </div>

          <h1 className="font-[family-name:var(--font-outfit)] text-3xl font-bold tracking-tight text-[#F4F0E8] sm:text-4xl">
            {project.title}
          </h1>

          {project.description && (
            <p className="mt-3 text-base leading-relaxed text-[#C2BEB6]">
              {project.description}
            </p>
          )}

          {project.techStack.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/50 px-3 py-1 font-mono text-[11px] text-[#E2D8C7]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E2D8C7] transition-colors hover:text-white"
                >
                  GitHub Repository ↗
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E2D8C7] transition-colors hover:text-white"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          )}
        </header>

        {project.content && (
          <div className="prose max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {project.content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </article>
  );
}
