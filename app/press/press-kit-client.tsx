"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  GlassActionButton,
  GlassButton,
  GlassCard,
  GlassTabs,
} from "@/components/liquid-glass";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import {
  MOON_CARD_OPTICS,
  MOON_DENSE_CARD_OPTICS,
  PROFILE,
} from "@/lib/profile";
import { SKILLS } from "@/app/constants/skills";
import {
  AnimatedHeight,
  LearnMoreChevron,
  MatrixLoader,
  PopNumber,
  ReasoningStream,
  RevealText,
  TextStateSwap,
  TiltSurface,
} from "../components/motion/primitives";
import { useToast } from "../components/motion/toast-provider";

const DOSSIER_REASONING_LINES = [
  "Voice agents with persistent episodic & semantic memory across web, mobile, and desktop",
  "Multi-agent orchestration graphs with tool-use guardrails and deterministic evaluation suites",
  "Rapid enterprise prototyping pipelines compressing concept-to-demo cycles by 10x",
  "Executive hands-on labs: EmTech 2026 agentic robotics & CLEX Japan Vibe Coding",
  "Production cloud foundations spanning AWS, Azure, GCP, Terraform, Docker & Kubernetes",
  "Sanitized architecture deep dives ready for live Staff/Lead AI system design interviews",
];

type BioVariant = "oneLine" | "short" | "full";
type BioPerspective = "third" | "first";

const BIO_OPTIONS: { value: BioVariant; label: string }[] = [
  { value: "oneLine", label: "One-Liner" },
  { value: "short", label: "Short Bio" },
  { value: "full", label: "Full Bio" },
];

const PERSPECTIVE_OPTIONS: { value: BioPerspective; label: string }[] = [
  { value: "third", label: "3rd Person" },
  { value: "first", label: "1st Person" },
];

const SKILL_GROUPS: { label: string; items: string[] }[] = [
  {
    label: "AI Systems & Agents",
    items: [
      "Generative AI",
      "Agentic RAG",
      "Autonomous Agents",
      "Task Automation Agents",
      "LangGraph",
      "LangChain",
      "LlamaIndex",
      "Semantic Kernel",
      "Vector Databases",
      "Cursor",
    ],
  },
  {
    label: "ML & Data Platforms",
    items: ["Python", "Machine Learning", "Databricks", "SQL", "PostgreSQL"],
  },
  {
    label: "Cloud & Infrastructure",
    items: ["Azure", "AWS", "GCP", "Terraform", "Docker", "Kubernetes", "DevOps"],
  },
  {
    label: "Full-Stack Engineering",
    items: [
      "TypeScript/JavaScript",
      "React/Next.js",
      "Java",
      "Spring Boot",
      "Quarkus",
      "Angular",
      "git",
    ],
  },
];

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function buildMarkdownDossier(): string {
  const stats = PROFILE.impactStats
    .map((s) => `- **${s.metric} ${s.label}:** ${s.context}`)
    .join("\n");
  const highlights = PROFILE.enterpriseHighlights
    .map((h) => `- **${h.title}** (${h.category}): ${h.summary} *Outcome:* ${h.outcome}`)
    .join("\n");
  const roles = PROFILE.experience
    .map(
      (exp) =>
        `### ${exp.role} — ${exp.company} (${exp.period})\n${exp.bullets
          .map((b) => `- ${b}`)
          .join("\n")}`
    )
    .join("\n\n");
  const topics = PROFILE.speakingTopics
    .map((t) => `- **${t.title}** (${t.audience}): ${t.summary}`)
    .join("\n");

  return `# ${PROFILE.name} — Candidate Dossier & Press Kit
**${PROFILE.titleLine}**
Website: https://hojin-ryoo.dev | GitHub: ${PROFILE.links.github} | LinkedIn: ${PROFILE.links.linkedin} | X: ${PROFILE.links.x}

## Short Bio
${PROFILE.bios.short}

## Key Impact Highlights
${stats}

## Enterprise AI Case Highlights
${highlights}

## Experience
${roles}

## Education
${PROFILE.education
  .map((e) => `- **${e.degree}**, ${e.school} (${e.period}) — ${e.detail}`)
  .join("\n")}

## Speaking & Workshop Topics
${topics}

## Core Skills
${SKILLS.join(", ")}
`;
}

export default function PressKitClient() {
  const { showToast } = useToast();
  const [bioVariant, setBioVariant] = useState<BioVariant>("short");
  const [perspective, setPerspective] = useState<BioPerspective>("third");

  const activeBio =
    perspective === "third"
      ? PROFILE.bios[bioVariant]
      : PROFILE.biosFirstPerson[bioVariant];

  const wordCount = useMemo(
    () => activeBio.trim().split(/\s+/).filter(Boolean).length,
    [activeBio]
  );

  const bioTitle =
    bioVariant === "oneLine"
      ? "One-Sentence Intro"
      : bioVariant === "short"
      ? "Short Bio (Panels & Recruiter Briefs)"
      : "Extended Bio (Features & Interviews)";

  const bioPerspectiveLabel =
    perspective === "third" ? "Third-Person" : "First-Person";

  const copySelectedBio = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(activeBio);
    }
    showToast({
      title: "Bio copied to clipboard",
      description: `${bioTitle} · ${bioPerspectiveLabel} (${wordCount} words)`,
    });
  };

  const copyFullDossier = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(buildMarkdownDossier());
    }
    showToast({
      title: "Markdown dossier copied",
      description: "Full bios, impact stats, career timeline & stack",
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 pt-10 pb-8 sm:px-6 sm:pt-12 lg:px-8">
      {/* HEADER WITH STUDIO HEADSHOT + DIRECT DOWNLOADS */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-3xl border border-[#E2D8C7]/35 bg-[#2C3240] shadow-[0_14px_34px_rgba(10,13,20,0.5)] sm:h-32 sm:w-28">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.assets.headshot}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>

            <RevealText
              immediate
              staggerMs={60}
              className="space-y-2.5"
              lines={[
                <p
                  key="eyebrow"
                  className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
                >
                  Press Kit &amp; Interview Dossier
                </p>,
                <h1
                  key="h1"
                  className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl"
                >
                  <span className="moon-text-gradient">
                    {PROFILE.name} — Dossier
                  </span>
                </h1>,
                <p
                  key="desc"
                  className="max-w-2xl text-sm leading-relaxed text-[#D2CEC6] sm:text-base"
                >
                  Approved first- and third-person bios, enterprise AI highlights,
                  speaking topics, and downloadable resume &amp; press assets.
                </p>,
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <GlassButton
              asChild
              material="tinted"
              size="lg"
              icon={<DownloadIcon />}
              className="bg-[#E2D8C7] text-[#222836]"
            >
              <a
                href={PROFILE.assets.resumePdf}
                download="Hojin-Ryoo-Resume.pdf"
                onClick={() =>
                  showToast({
                    title: "Downloading Resume PDF",
                    description: "Hojin-Ryoo-Resume.pdf",
                  })
                }
              >
                Resume PDF
              </a>
            </GlassButton>

            <GlassButton
              asChild
              material="clear"
              size="lg"
              tint={0.45}
              icon={<DownloadIcon />}
              className="border border-[#E2D8C7]/25 bg-[#222836]/55 text-[#F4F0E8]"
            >
              <a
                href={PROFILE.assets.pressKitZip}
                download="hojin-ryoo-press-kit.zip"
                onClick={() =>
                  showToast({
                    title: "Downloading Press Kit",
                    description: "hojin-ryoo-press-kit.zip",
                  })
                }
              >
                Press Kit .zip
              </a>
            </GlassButton>

            <GlassActionButton
              aria-label="Copy complete Markdown dossier"
              material="clear"
              size="lg"
              tint={0.45}
              icon={<CopyIcon />}
              pendingLabel="Formatting"
              successLabel="Dossier Copied"
              resetAfter={2600}
              onAction={copyFullDossier}
              className="border border-[#E2D8C7]/20 bg-[#222836]/50 text-[#E2D8C7]"
            >
              Copy Markdown
            </GlassActionButton>
          </div>
        </div>

        {/* Quick Section Anchors */}
        <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs">
          {[
            { href: "#bios", label: "01 Approved Bios" },
            { href: "#enterprise", label: "02 Enterprise AI" },
            { href: "#speaking", label: "03 Speaking & Workshops" },
            { href: "#timeline", label: "04 Career Dossier" },
            { href: "#assets", label: "05 Media & Downloads" },
            { href: "#stack", label: "06 Core Stack" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-[#E2D8C7]/15 bg-[#222836]/55 px-3.5 py-1.5 text-[#C2BEB6] backdrop-blur-md transition-colors hover:border-[#E2D8C7]/35 hover:text-[#E2D8C7]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </section>

      {/* 01 / APPROVED BIOS — First/Third-Person + Length GlassTabs + Copy Droplet */}
      <section id="bios" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              01 / Approved Copy
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
              Copy-Ready Bios
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <GlassTabs<BioPerspective>
              aria-label="Bio perspective"
              value={perspective}
              onValueChange={setPerspective}
              options={PERSPECTIVE_OPTIONS}
              size="sm"
              highlightClassName="bg-[#E2D8C7]/20 border border-[#E2D8C7]/30"
              className="border border-[#E2D8C7]/16 bg-[#222836]/65 backdrop-blur-xl"
            />
            <GlassTabs<BioVariant>
              aria-label="Bio length"
              value={bioVariant}
              onValueChange={setBioVariant}
              options={BIO_OPTIONS}
              size="sm"
              highlightClassName="bg-[#E2D8C7]/20 border border-[#E2D8C7]/30"
              className="border border-[#E2D8C7]/16 bg-[#222836]/65 backdrop-blur-xl"
            />
          </div>
        </div>

        <GlassCard
          blur={6}
          tint={0.68}
          optics={MOON_DENSE_CARD_OPTICS}
          className="rounded-[28px] p-6 sm:p-8"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2D8C7]/14 pb-4">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#A19E99]">
              <TextStateSwap
                text={bioTitle}
                className="uppercase tracking-wider text-[#E2D8C7]"
              />
              <span>·</span>
              <TextStateSwap text={bioPerspectiveLabel} />
              <span>·</span>
              <span className="inline-flex items-baseline gap-1">
                <PopNumber value={wordCount} triggerOnView={false} className="text-[#E2D8C7]" />
                <span>words</span>
              </span>
            </div>

            <GlassActionButton
              aria-label="Copy selected bio"
              material="clear"
              size="sm"
              tint={0.45}
              icon={<CopyIcon />}
              pendingLabel="Copying"
              successLabel="Copied"
              resetAfter={2200}
              resetKey={`${perspective}-${bioVariant}`}
              onAction={copySelectedBio}
              className="border border-[#E2D8C7]/22 bg-[#3A404E]/55 text-[#F4F0E8]"
            >
              Copy Bio
            </GlassActionButton>
          </div>

          {/* Stream 03: card-resize smooth height transition */}
          <AnimatedHeight>
            <div className="space-y-4 text-base leading-relaxed text-[#E9E4DB] sm:text-[1.0625rem]">
              {activeBio.split("\n\n").map((paragraph, idx) => (
                <p key={`${perspective}-${bioVariant}-${idx}`}>{paragraph}</p>
              ))}
            </div>
          </AnimatedHeight>
        </GlassCard>
      </section>

      {/* 02 / ENTERPRISE AI CASE HIGHLIGHTS (Confidentiality-Safe Summaries) */}
      <section id="enterprise" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              02 / Applied Architecture
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
              Enterprise AI Case Highlights
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#C2BEB6] sm:text-base">
              High-level architectural summaries of internal enterprise AI work
              (sanitized for confidentiality — full design walkthroughs
              available during live interviews).
            </p>
          </div>
          <Link
            href="/projects"
            className="t-learn text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
          >
            <span>Public projects</span>
            <LearnMoreChevron />
          </Link>
        </div>

        {/* Stream 06: AI-Native Architecture Reasoning Stream */}
        <div className="moon-surface flex flex-col gap-3 rounded-3xl px-5 py-4 sm:flex-row sm:items-center sm:gap-5">
          <div className="flex shrink-0 items-center gap-2.5">
            <MatrixLoader variant="scan" rounded={false} />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E2D8C7]">
              System Signals
            </span>
          </div>
          <ReasoningStream
            lines={DOSSIER_REASONING_LINES}
            heightClassName="h-16 w-full shrink-0 sm:h-14 sm:flex-1"
            holdMs={1500}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PROFILE.enterpriseHighlights.map((item) => (
            <TiltSurface key={item.id} maxTilt={5} className="h-full">
              <article className="moon-surface moon-surface-hover flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#E2D8C7]/85">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#A19E99]">
                    {item.context}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#D2CEC6]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 space-y-4 border-t border-[#E2D8C7]/12 pt-4">
                  <p className="text-xs leading-relaxed text-[#E2D8C7]">
                    <span className="font-mono uppercase tracking-wider text-[#A19E99]">
                      Outcome:{" "}
                    </span>
                    {item.outcome}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/45 px-2.5 py-0.5 font-mono text-[11px] text-[#E9E4DB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* 03 / SPEAKING, WORKSHOPS & FACILITATION */}
      <section id="speaking" className="scroll-mt-24 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            03 / Speaking &amp; Workshops
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
            Signature Topics &amp; Facilitation
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#C2BEB6] sm:text-base">
            Select any topic below to view audience fit and core takeaways.
          </p>
        </div>

        {/* Liquid Glass Tiles Accordion */}
        <GlassAccordion
          variant="tiles"
          defaultValue={["agentic-sdlc"]}
          tint={0.62}
          blur={8}
          optics={MOON_DENSE_CARD_OPTICS}
          className="w-full"
        >
          {PROFILE.speakingTopics.map((topic) => (
            <GlassAccordionItem key={topic.id} value={topic.id}>
              <GlassAccordionTrigger className="text-left text-[#F4F0E8]">
                <span className="flex flex-col gap-1.5 pr-4">
                  <span className="w-fit rounded-full border border-[#E2D8C7]/25 bg-[#E2D8C7]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E2D8C7]">
                    {topic.format}
                  </span>
                  <span className="font-[family-name:var(--font-outfit)] text-base font-semibold sm:text-lg">
                    {topic.title}
                  </span>
                  <span className="font-mono text-[11px] font-normal text-[#A19E99]">
                    Audience: {topic.audience}
                  </span>
                </span>
              </GlassAccordionTrigger>
              <GlassAccordionContent className="text-[#D2CEC6]">
                <p className="mb-4 text-sm leading-relaxed sm:text-base">
                  {topic.summary}
                </p>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#E2D8C7]">
                  Key Takeaways
                </p>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#C2BEB6]">
                  {topic.takeaways.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>

        {/* Event Facilitation Visual Proof */}
        <div className="grid gap-6 md:grid-cols-2">
          {PROFILE.eventHighlights.map((event) => (
            <TiltSurface key={event.postSlug} maxTilt={5.5} className="h-full">
              <Link
                href={`/blog/${event.postSlug}`}
                className="moon-surface moon-surface-hover group flex h-full flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1B202C]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#222836]/85 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#E2D8C7]/25 bg-[#222836]/75 px-3 py-1 font-mono text-[11px] text-[#E2D8C7] backdrop-blur-md">
                    {event.date}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs text-[#A19E99]">{event.role}</p>
                    <h3 className="mt-1 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8] group-hover:text-[#E2D8C7]">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C2BEB6]">
                      {event.summary}
                    </p>
                  </div>
                  <p className="t-learn mt-4 text-xs font-medium text-[#E2D8C7]">
                    <span>Read recap</span>
                    <LearnMoreChevron />
                  </p>
                </div>
              </Link>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* 04 / CAREER DOSSIER TIMELINE */}
      <section id="timeline" className="scroll-mt-24 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            04 / Experience &amp; Education
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
            Career Dossier
          </h2>
        </div>

        <div className="space-y-6">
          {PROFILE.experience.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="moon-surface rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-[#E2D8C7]/12 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  {exp.logo && (
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#E2D8C7]/15 bg-[#222836]/65 p-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8] sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 font-mono text-sm text-[#E2D8C7]">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#A19E99]">
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium text-[#E2D8C7]/90 sm:text-base">
                {exp.summary}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D2CEC6]">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#E2D8C7]/70" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 pt-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/45 px-3 py-1 font-mono text-[11px] text-[#E2D8C7]/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Education */}
        <div className="grid gap-4 md:grid-cols-2">
          {PROFILE.education.map((edu) => (
            <div key={edu.school} className="moon-surface rounded-3xl p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-8 items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={edu.logo}
                    alt={`${edu.school} logo`}
                    className={
                      edu.logo.includes("penn-state")
                        ? "h-3.5 w-auto object-contain opacity-90"
                        : "h-7 w-auto object-contain opacity-90"
                    }
                  />
                </div>
                <span className="font-mono text-xs text-[#8F94A0]">
                  {edu.period}
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-lg font-semibold text-[#F4F0E8]">
                {edu.degree}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[#E2D8C7]">
                {edu.school}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#C2BEB6]">
                {edu.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 / MEDIA ASSETS & DOWNLOADS */}
      <section id="assets" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              05 / Press &amp; Interview Packet
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
              Media Assets &amp; Downloads
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#C2BEB6]">
              Download individual files below or grab the complete press bundle
              in a single `.zip` archive.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PROFILE.pressAssets.map((asset) => (
            <GlassCard
              key={asset.title}
              blur={5}
              tint={0.58}
              optics={MOON_CARD_OPTICS}
              className={`flex flex-col justify-between gap-4 rounded-3xl p-6 ${
                asset.type === "bundle" ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#A19E99]">
                      {asset.type}
                    </span>
                    <span className="rounded-full border border-[#E2D8C7]/30 bg-[#E2D8C7]/12 px-2.5 py-0.5 font-mono text-[10px] text-[#E2D8C7]">
                      {asset.status}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-outfit)] text-lg font-semibold text-[#F4F0E8]">
                    {asset.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#C2BEB6]">
                    {asset.meta}
                  </p>
                </div>

                {"preview" in asset && asset.preview && (
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-[#E2D8C7]/25 bg-[#1B202C]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={asset.preview}
                      alt={asset.title}
                      className={`h-full w-full object-cover ${
                        asset.type === "headshot" ? "object-[50%_20%]" : ""
                      }`}
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <GlassButton
                  asChild
                  size="sm"
                  material={asset.type === "bundle" ? "tinted" : "clear"}
                  tint={0.45}
                  icon={<DownloadIcon />}
                  className={
                    asset.type === "bundle"
                      ? "bg-[#E2D8C7] text-[#222836]"
                      : "border border-[#E2D8C7]/25 bg-[#222836]/60 text-[#E2D8C7]"
                  }
                >
                  <a
                    href={asset.href}
                    download={asset.filename}
                    onClick={() =>
                      showToast({
                        title: `Downloading ${asset.title}`,
                        description: asset.filename,
                      })
                    }
                  >
                    {asset.type === "bundle"
                      ? "Download Full Press Kit (.zip)"
                      : "Download"}
                  </a>
                </GlassButton>
                {asset.type === "resume" && (
                  <a
                    href={asset.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[#A19E99] transition-colors hover:text-[#E2D8C7]"
                  >
                    Open in new tab ↗
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 06 / CORE TECHNICAL STACK */}
      <section id="stack" className="scroll-mt-24 space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            06 / Capabilities
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
            Core Technical Stack
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="moon-surface rounded-3xl p-6">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[#E2D8C7]">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/45 px-3 py-1 text-xs font-medium text-[#E9E4DB]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
