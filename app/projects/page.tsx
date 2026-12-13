import { projects } from "@/lib/projects";
import ProjectCard from "../components/ProjectCard";
import { RevealText } from "../components/motion/primitives";

export const metadata = {
  title: "Projects | Hojin Ryoo",
  description: "Selected AI, machine learning, and software engineering projects.",
};

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <RevealText
          immediate
          staggerMs={60}
          className="space-y-3"
          lines={[
            <p
              key="eyebrow"
              className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
            >
              Proof of Work
            </p>,
            <h1
              key="h1"
              className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl"
            >
              <span className="moon-text-gradient">Projects &amp; Case Studies</span>
            </h1>,
            <p key="desc" className="text-base leading-relaxed text-[#D2CEC6]">
              Applied machine learning, AI systems, data science research, and web
              engineering work.
            </p>,
          ]}
        />
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {projects.length === 0 && (
        <div className="moon-surface rounded-3xl py-12 text-center">
          <p className="text-[#C2BEB6]">
            No projects to display yet. Check back soon!
          </p>
        </div>
      )}
    </div>
  );
}
