"use client";

import Link from "next/link";
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassCard,
} from "@/components/liquid-glass";
import { MOON_CARD_OPTICS, PROFILE } from "@/lib/profile";
import type { Project } from "@/lib/projects";
import type { BlogPost } from "@/lib/mdx";
import ProjectCard from "./ProjectCard";
import BlogCard from "./BlogCard";

interface HomeHubProps {
  featuredProjects: Project[];
  recentPosts: BlogPost[];
}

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

function ArrowUpRightIcon() {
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
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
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

export default function HomeHub({ featuredProjects, recentPosts }: HomeHubProps) {
  const copyShortBio = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(PROFILE.bios.short);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 pt-10 pb-8 sm:px-6 sm:pt-12 lg:px-8">
      {/* 01 / HERO — Identity + Liquid Glass Candidate Snapshot */}
      <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              01 / Personal Hub &amp; Press Kit
            </span>
            <GlassBadge
              speed={0.32}
              tint={0.78}
              className="w-24 !bg-[#3A404E] !text-[#E2D8C7]"
              dotColor="#E2D8C7"
            >
              AI Lead
            </GlassBadge>
          </div>

          <div className="space-y-3">
            <h1 className="font-[family-name:var(--font-outfit)] text-5xl font-bold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              <span className="moon-text-gradient">{PROFILE.name}</span>
            </h1>
            <p className="font-mono text-sm tracking-wide text-[#E2D8C7]/90 sm:text-base">
              {PROFILE.titleLine} · {PROFILE.location} · 6+ Yrs AI &amp; Cloud
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-[#D2CEC6] sm:text-lg">
            {PROFILE.tagline}
          </p>

          {/* Liquid Glass Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <GlassButton
              asChild
              material="tinted"
              size="lg"
              icon={<ArrowUpRightIcon />}
              className="bg-[#E2D8C7] text-[#222836] shadow-[0_12px_32px_rgba(226,216,199,0.2)]"
            >
              <Link href="/press">Open Press Kit</Link>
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
                href={PROFILE.assets.resumePdf}
                download="Hojin-Ryoo-Resume.pdf"
              >
                Resume PDF
              </a>
            </GlassButton>

            <GlassActionButton
              aria-label="Copy short bio"
              material="clear"
              size="lg"
              tint={0.45}
              icon={<CopyIcon />}
              pendingLabel="Copying"
              successLabel="Bio Copied"
              resetAfter={2400}
              onAction={copyShortBio}
              className="border border-[#E2D8C7]/20 bg-[#222836]/50 text-[#E2D8C7]"
            >
              Copy Bio
            </GlassActionButton>
          </div>
        </div>

        {/* Right Hero Focal Lens — Prominent Portrait + Candidate Snapshot GlassCard */}
        <div className="lg:col-span-5">
          <GlassCard
            blur={5}
            tint={0.54}
            optics={MOON_CARD_OPTICS}
            className="relative rounded-[28px] p-5 sm:p-6"
          >
            {/* Prominent Editorial Portrait */}
            <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E2D8C7]/28 bg-[#2C3240] shadow-[0_14px_34px_rgba(10,13,20,0.45)] sm:aspect-[5/4]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.assets.headshot}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-[50%_16%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#222836]/90 via-[#222836]/35 to-transparent" />
              <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E2D8C7]/85">
                    Candidate Snapshot
                  </p>
                  <p className="font-[family-name:var(--font-outfit)] text-lg font-semibold leading-tight text-[#F4F0E8]">
                    {PROFILE.name}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E2D8C7]/35 bg-[#222836]/75 px-3 py-1 font-mono text-[11px] text-[#E2D8C7] backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-[#E2D8C7]" />
                  {PROFILE.location}
                </span>
              </div>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A19E99]">
                  Scope
                </dt>
                <dd className="font-medium text-[#F4F0E8]">
                  3 AI-Native Teams · 100+ Engineers Mentored · Firm-wide AI SME
                </dd>
              </div>

              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A19E99]">
                  Building
                </dt>
                <dd className="text-[#D2CEC6]">
                  Voice Agents with Memory, Multi-Agent Systems &amp; Cross-Platform Apps
                </dd>
              </div>

              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A19E99]">
                  Workshops &amp; Background
                </dt>
                <dd className="text-[#D2CEC6]">
                  CLEX Japan · EmTech 2026 · Ex-GM (Top 5%) · UIUC M.C.S. (4.00)
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex items-center justify-between border-t border-[#E2D8C7]/15 pt-3.5 text-xs">
              <Link
                href="/press#enterprise"
                className="font-medium text-[#E2D8C7] transition-colors hover:text-white"
              >
                Enterprise AI Highlights →
              </Link>
              <a
                href={PROFILE.assets.pressKitZip}
                download="hojin-ryoo-press-kit.zip"
                className="font-mono text-[#A19E99] transition-colors hover:text-[#E2D8C7]"
              >
                Press Kit .zip ↓
              </a>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* AFFILIATIONS & PEDIGREE STRIP — Official Company & University Marks */}
      <section aria-label="Affiliated companies and universities">
        <div className="moon-surface rounded-[28px] px-5 py-5 sm:px-7 sm:py-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2D8C7]/10 pb-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
              Affiliations &amp; Pedigree
            </p>
            <Link
              href="/press#timeline"
              className="font-mono text-[11px] text-[#E2D8C7]/80 transition-colors hover:text-white"
            >
              Career Dossier →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {PROFILE.affiliations.map((org) => (
              <Link
                key={org.name}
                href="/press#timeline"
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-[#E2D8C7]/10 bg-[#222836]/45 px-4 py-4 transition-all hover:border-[#E2D8C7]/30 hover:bg-[#3A404E]/45"
              >
                <div className="flex h-10 items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={org.logo}
                    alt={`${org.name} logo`}
                    className={`${org.logoClassName} object-contain opacity-85 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0`}
                  />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-outfit)] text-sm font-semibold text-[#F4F0E8]">
                    {org.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#A19E99]">
                    {org.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / IMPACT METRICS — 4 Liquid Glass KPI Cards */}
      <section aria-labelledby="impact-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              02 / Quantified Track Record
            </p>
            <h2
              id="impact-heading"
              className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl"
            >
              Selected Impact Highlights
            </h2>
          </div>
          <Link
            href="/press#timeline"
            className="text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
          >
            View full experience →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.impactStats.map((stat) => (
            <GlassCard
              key={stat.label}
              blur={4}
              tint={0.56}
              optics={MOON_CARD_OPTICS}
              className="rounded-3xl p-5"
            >
              <p className="font-[family-name:var(--font-outfit)] text-3xl font-bold tracking-tight text-[#E2D8C7] sm:text-4xl">
                {stat.metric}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#F4F0E8]">
                {stat.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C2BEB6]">
                {stat.context}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 03 / SPEAKING & FACILITATION SHOWCASE */}
      <section aria-labelledby="speaking-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              03 / Workshops &amp; Speaking
            </p>
            <h2
              id="speaking-heading"
              className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl"
            >
              In the Room &amp; On Stage
            </h2>
          </div>
          <Link
            href="/press#speaking"
            className="text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
          >
            Speaking topics &amp; press assets →
          </Link>
        </div>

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
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#222836]/85 via-[#222836]/15 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full border border-[#E2D8C7]/25 bg-[#222836]/75 px-3 py-1 font-mono text-[11px] text-[#E2D8C7] backdrop-blur-md">
                  {event.date}
                </span>
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-[#A19E99]">{event.role}</p>
                <h3 className="mt-1.5 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8] transition-colors group-hover:text-[#E2D8C7]">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C2BEB6]">
                  {event.summary}
                </p>
                <p className="mt-4 text-xs font-medium text-[#E2D8C7]">
                  Read recap →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 04 / SELECTED PROJECTS */}
      {featuredProjects.length > 0 && (
        <section aria-labelledby="projects-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
                04 / Proof of Work
              </p>
              <h2
                id="projects-heading"
                className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl"
              >
                Selected Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
            >
              All projects →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* 05 / RECENT WRITING */}
      {recentPosts.length > 0 && (
        <section aria-labelledby="writing-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
                05 / Writing &amp; Field Notes
              </p>
              <h2
                id="writing-heading"
                className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl"
              >
                Latest Updates
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
            >
              All writing →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* 06 / PRESS KIT & INTERVIEW PACKET BANNER */}
      <section>
        <GlassCard
          blur={6}
          tint={0.58}
          optics={MOON_CARD_OPTICS}
          className="rounded-[32px] p-7 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E2D8C7]/85">
                06 / Interview &amp; Media Ready
              </p>
              <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl">
                Need a bio, career dossier, or full press kit?
              </h2>
              <p className="text-sm leading-relaxed text-[#C2BEB6] sm:text-base">
                The Press Kit page collects first- and third-person bios,
                enterprise AI highlights, speaking topics, and downloadable
                resume/headshot assets in one place.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <GlassButton
                asChild
                material="tinted"
                size="lg"
                icon={<ArrowUpRightIcon />}
                className="bg-[#E2D8C7] text-[#222836]"
              >
                <Link href="/press">Open Press Kit</Link>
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
                >
                  Download .zip
                </a>
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
