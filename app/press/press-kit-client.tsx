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

type BioVariant = "oneLine" | "short" | "full";

const BIO_OPTIONS: { value: BioVariant; label: string }[] = [
  { value: "oneLine", label: "One-Liner" },
  { value: "short", label: "Short Bio" },
  { value: "full", label: "Full Bio" },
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
GitHub: ${PROFILE.links.github} | LinkedIn: ${PROFILE.links.linkedin} | X: ${PROFILE.links.x}

## Short Bio
${PROFILE.bios.short}

## Key Impact Highlights
${stats}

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
  const [bioVariant, setBioVariant] = useState<BioVariant>("short");

  const activeBio = PROFILE.bios[bioVariant];
  const wordCount = useMemo(
    () => activeBio.trim().split(/\s+/).filter(Boolean).length,
    [activeBio]
  );

  const copySelectedBio = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(activeBio);
    }
  };

  const copyFullDossier = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(buildMarkdownDossier());
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 pt-12 pb-8 sm:px-6 lg:px-8">
      {/* HEADER */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              Press Kit &amp; Interview Dossier
            </p>
            <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="moon-text-gradient">
                {PROFILE.name} — Dossier
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#D2CEC6] sm:text-lg">
              Approved bios, quantified impact, speaking &amp; workshop topics,
              and downloadable media assets curated for interviewers, hiring
              teams, and event organizers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <GlassActionButton
              aria-label="Copy complete Markdown dossier"
              material="tinted"
              size="lg"
              icon={<CopyIcon />}
              pendingLabel="Formatting"
              successLabel="Dossier Copied"
              resetAfter={2600}
              onAction={copyFullDossier}
              className="bg-[#E2D8C7] text-[#222836]"
            >
              Copy Markdown Dossier
            </GlassActionButton>
            <GlassButton
              asChild
              material="clear"
              size="lg"
              tint={0.45}
              className="border border-[#E2D8C7]/25 bg-[#222836]/55 text-[#F4F0E8]"
            >
              <Link href="/contact">Book / Inquire</Link>
            </GlassButton>
          </div>
        </div>

        {/* Quick Section Anchors */}
        <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs">
          {[
            { href: "#bios", label: "01 Approved Bios" },
            { href: "#speaking", label: "02 Speaking & Workshops" },
            { href: "#timeline", label: "03 Career Dossier" },
            { href: "#assets", label: "04 Media & Downloads" },
            { href: "#stack", label: "05 Core Stack" },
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

      {/* 01 / APPROVED BIOS — GlassCard + GlassTabs + GlassActionButton */}
      <section id="bios" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              01 / Approved Copy
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
              Copy-Ready Bios
            </h2>
          </div>

          <GlassTabs<BioVariant>
            aria-label="Bio length"
            value={bioVariant}
            onValueChange={setBioVariant}
            options={BIO_OPTIONS}
            size="md"
            highlightClassName="bg-[#E2D8C7]/20 border border-[#E2D8C7]/30"
            className="border border-[#E2D8C7]/16 bg-[#222836]/65 backdrop-blur-xl"
          />
        </div>

        <GlassCard
          blur={6}
          tint={0.68}
          optics={MOON_DENSE_CARD_OPTICS}
          className="rounded-[28px] p-6 sm:p-8"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2D8C7]/14 pb-4">
            <div className="flex items-center gap-3 font-mono text-xs text-[#A19E99]">
              <span className="uppercase tracking-wider text-[#E2D8C7]">
                {bioVariant === "oneLine"
                  ? "One-Sentence Intro"
                  : bioVariant === "short"
                  ? "Short Bio (Panels & Recruiter Briefs)"
                  : "Extended Bio (Features & Interviews)"}
              </span>
              <span>·</span>
              <span>{wordCount} words</span>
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
              resetKey={bioVariant}
              onAction={copySelectedBio}
              className="border border-[#E2D8C7]/22 bg-[#3A404E]/55 text-[#F4F0E8]"
            >
              Copy Bio
            </GlassActionButton>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-[#E9E4DB] sm:text-[1.0625rem]">
            {activeBio.split("\n\n").map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* 02 / SPEAKING, WORKSHOPS & FACILITATION */}
      <section id="speaking" className="scroll-mt-24 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            02 / Speaking &amp; Workshops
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
                <span className="flex flex-col gap-1 pr-4">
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
            <Link
              key={event.postSlug}
              href={`/blog/${event.postSlug}`}
              className="moon-surface moon-surface-hover group overflow-hidden rounded-3xl"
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
              <div className="p-6">
                <p className="font-mono text-xs text-[#A19E99]">{event.role}</p>
                <h3 className="mt-1 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8] group-hover:text-[#E2D8C7]">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C2BEB6]">
                  {event.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 03 / CAREER DOSSIER TIMELINE */}
      <section id="timeline" className="scroll-mt-24 space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            03 / Experience &amp; Education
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
              <div className="flex flex-col justify-between gap-2 border-b border-[#E2D8C7]/12 pb-5 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8] sm:text-2xl">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-[#E2D8C7]">
                    {exp.company}
                  </p>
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
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#A19E99]">
                  Education
                </p>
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

      {/* 04 / MEDIA ASSETS & DOWNLOADS */}
      <section id="assets" className="scroll-mt-24 space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            04 / Press &amp; Interview Packet
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
            Media Assets &amp; Downloads
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#C2BEB6]">
            Direct access to approved event imagery, plus dedicated drop-in
            slots for your latest Resume PDF and press headshot.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PROFILE.pressAssets.map((asset) => {
            const isAvailable = asset.status === "Available now";
            return (
              <GlassCard
                key={asset.title}
                blur={5}
                tint={0.58}
                optics={MOON_CARD_OPTICS}
                className="flex flex-col justify-between gap-4 rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#A19E99]">
                      {asset.type}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                        isAvailable
                          ? "border-[#E2D8C7]/30 bg-[#E2D8C7]/12 text-[#E2D8C7]"
                          : "border-[#A19E99]/25 bg-[#3A404E]/50 text-[#A19E99]"
                      }`}
                    >
                      {asset.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-lg font-semibold text-[#F4F0E8]">
                    {asset.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#C2BEB6]">
                    {asset.meta}
                  </p>
                </div>

                <div>
                  {isAvailable ? (
                    <GlassButton
                      asChild
                      size="sm"
                      material="clear"
                      tint={0.45}
                      icon={<DownloadIcon />}
                      className="border border-[#E2D8C7]/25 bg-[#222836]/60 text-[#E2D8C7]"
                    >
                      <a href={asset.href} download>
                        Download Asset
                      </a>
                    </GlassButton>
                  ) : (
                    <p className="font-mono text-[11px] text-[#8F94A0]">
                      Add file at{" "}
                      <code className="text-[#E2D8C7]">{asset.href}</code> to
                      activate instant download.
                    </p>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* 05 / CORE TECHNICAL STACK */}
      <section id="stack" className="scroll-mt-24 space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            05 / Capabilities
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
