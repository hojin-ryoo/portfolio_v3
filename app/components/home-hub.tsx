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
import {
  LearnMoreChevron,
  MatrixLoader,
  PopNumber,
  RevealText,
  ShimmerText,
  ThinkingStates,
  TiltSurface,
} from "./motion/primitives";
import { useToast } from "./motion/toast-provider";
import { TransitionLink } from "./motion/page-transition";

const SNAPSHOT_SIGNALS = [
  "Architecting multi-agent systems",
  "Shipping voice agents with memory",
  "Leading 3 AI-native delivery squads",
];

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

function CalendarIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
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
  const { showToast } = useToast();

  const copyShortBio = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(PROFILE.bios.short);
    }
    showToast({
      title: "Short bio copied",
      description: "Ready for recruiter intros & panel briefs",
    });
  };

  const notifyDownload = (title: string, description: string) => {
    showToast({ title, description });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 pt-10 pb-8 sm:px-6 sm:pt-12 lg:px-8">
      {/* 01 / HERO — Identity + Liquid Glass Candidate Snapshot */}
      <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em]">
              <ShimmerText text="01 / Personal Hub & Press Kit" />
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

          <RevealText
            immediate
            staggerMs={65}
            className="space-y-3"
            lines={[
              <h1
                key="h1"
                className="font-[family-name:var(--font-outfit)] text-5xl font-bold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
              >
                <span className="moon-text-gradient">{PROFILE.name}</span>
              </h1>,
              <p
                key="sub"
                className="font-mono text-sm tracking-wide text-[#E2D8C7]/90 sm:text-base"
              >
                {PROFILE.titleLine} · {PROFILE.location} · 6+ Yrs AI &amp; Cloud
              </p>,
              <p
                key="tag"
                className="max-w-2xl pt-2 text-base leading-relaxed text-[#D2CEC6] sm:text-lg"
              >
                {PROFILE.tagline}
              </p>,
            ]}
          />

          {/* Liquid Glass Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <GlassButton
              asChild
              material="tinted"
              size="lg"
              icon={<ArrowUpRightIcon />}
              className="bg-[#E2D8C7] text-[#222836] shadow-[0_12px_32px_rgba(226,216,199,0.2)]"
            >
              <TransitionLink href="/press">Open Press Kit</TransitionLink>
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
                onClick={() =>
                  notifyDownload("Downloading Resume PDF", "Hojin-Ryoo-Resume.pdf")
                }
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
        <div className="space-y-3 lg:col-span-5">
          <GlassCard
            blur={5}
            tint={0.54}
            optics={MOON_CARD_OPTICS}
            className="relative rounded-[28px] p-5 sm:p-6"
          >
            {/* Prominent Editorial Portrait + Docked Luminous Booking Bar */}
            <a
              href={PROFILE.links.booking}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Book a 15-minute call with ${PROFILE.name}`}
              className="group mb-5 block overflow-hidden rounded-2xl border border-[#E2D8C7]/35 bg-[#2C3240] shadow-[0_16px_38px_rgba(10,13,20,0.5)] transition-all duration-300 hover:border-[#E2D8C7]/65 hover:shadow-[0_20px_44px_rgba(10,13,20,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2D8C7]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[5/4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROFILE.assets.headshot}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-[50%_16%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#222836]/92 via-[#222836]/40 to-transparent" />
                <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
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

              {/* High-contrast Moon Haze booking strip flush beneath portrait */}
              <div className="flex items-center justify-between bg-[#E2D8C7] px-4 py-3 text-[#222836] transition-colors duration-200 group-hover:bg-[#F4F0E8]">
                <span className="font-[family-name:var(--font-outfit)] text-sm font-semibold tracking-tight sm:text-[15px]">
                  Book a 15-min call
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[#222836]/80">
                  <span className="hidden sm:inline">Proton Calendar</span>
                  <CalendarIcon className="size-4 text-[#222836] transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>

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
              <TransitionLink
                href="/press#enterprise"
                className="t-learn font-medium text-[#E2D8C7] transition-colors hover:text-white"
              >
                <span>Enterprise AI Highlights</span>
                <LearnMoreChevron />
              </TransitionLink>
              <a
                href={PROFILE.assets.pressKitZip}
                download="hojin-ryoo-press-kit.zip"
                onClick={() =>
                  notifyDownload("Downloading Press Kit", "hojin-ryoo-press-kit.zip")
                }
                className="font-mono text-[#A19E99] transition-colors hover:text-[#E2D8C7]"
              >
                Press Kit .zip ↓
              </a>
            </div>
          </GlassCard>

          {/* Live AI status strip placed outside GlassCard so ThinkingStates DOM swaps never wake GlassCard's MutationObserver */}
          <div className="moon-surface flex items-center gap-2.5 rounded-2xl px-4 py-2.5">
            <MatrixLoader variant="orbit" rounded />
            <ThinkingStates
              states={SNAPSHOT_SIGNALS}
              holdMs={2600}
              className="font-mono text-[11px]"
            />
          </div>
        </div>
      </section>

      {/* AFFILIATIONS & PEDIGREE STRIP — Official Company & University Marks */}
      <section aria-label="Affiliated companies and universities">
        <div className="moon-surface rounded-[28px] px-5 py-5 sm:px-7 sm:py-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2D8C7]/10 pb-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
              Affiliations &amp; Pedigree
            </p>
            <TransitionLink
              href="/press#timeline"
              className="t-learn font-mono text-[11px] text-[#E2D8C7]/80 transition-colors hover:text-white"
            >
              <span>Career Dossier</span>
              <LearnMoreChevron />
            </TransitionLink>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {PROFILE.affiliations.map((org) => (
              <TiltSurface key={org.name} maxTilt={5.5} className="h-full">
                <Link
                  href="/press#timeline"
                  className="group flex h-full flex-col justify-between gap-3 rounded-2xl border border-[#E2D8C7]/10 bg-[#222836]/45 px-4 py-4 transition-all hover:border-[#E2D8C7]/30 hover:bg-[#3A404E]/45"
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
              </TiltSurface>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / IMPACT METRICS — 4 Liquid Glass KPI Cards */}
      <section aria-labelledby="impact-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <RevealText
            lines={[
              <p
                key="eyebrow"
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
              >
                02 / Quantified Track Record
              </p>,
              <h2
                key="heading"
                id="impact-heading"
                className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl"
              >
                Selected Impact Highlights
              </h2>,
            ]}
          />
          <TransitionLink
            href="/press#timeline"
            className="t-learn text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
          >
            <span>View full experience</span>
            <LearnMoreChevron />
          </TransitionLink>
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
                <PopNumber value={stat.metric} />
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
          <RevealText
            lines={[
              <p
                key="eyebrow"
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
              >
                03 / Workshops &amp; Speaking
              </p>,
              <h2
                key="heading"
                id="speaking-heading"
                className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl"
              >
                In the Room &amp; On Stage
              </h2>,
            ]}
          />
          <TransitionLink
            href="/press#speaking"
            className="t-learn text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
          >
            <span>Speaking topics &amp; press assets</span>
            <LearnMoreChevron />
          </TransitionLink>
        </div>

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
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#222836]/85 via-[#222836]/15 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#E2D8C7]/25 bg-[#222836]/75 px-3 py-1 font-mono text-[11px] text-[#E2D8C7] backdrop-blur-md">
                    {event.date}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs text-[#A19E99]">{event.role}</p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8] transition-colors group-hover:text-[#E2D8C7]">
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

      {/* 04 / SELECTED PROJECTS */}
      {featuredProjects.length > 0 && (
        <section aria-labelledby="projects-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <RevealText
              lines={[
                <p
                  key="eyebrow"
                  className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
                >
                  04 / Proof of Work
                </p>,
                <h2
                  key="heading"
                  id="projects-heading"
                  className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl"
                >
                  Selected Projects
                </h2>,
              ]}
            />
            <TransitionLink
              href="/projects"
              className="t-learn text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
            >
              <span>All projects</span>
              <LearnMoreChevron />
            </TransitionLink>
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
            <RevealText
              lines={[
                <p
                  key="eyebrow"
                  className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
                >
                  05 / Writing &amp; Field Notes
                </p>,
                <h2
                  key="heading"
                  id="writing-heading"
                  className="mt-1.5 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#F4F0E8] sm:text-3xl"
                >
                  Latest Updates
                </h2>,
              ]}
            />
            <TransitionLink
              href="/blog"
              className="t-learn text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
            >
              <span>All writing</span>
              <LearnMoreChevron />
            </TransitionLink>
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
                <TransitionLink href="/press">Open Press Kit</TransitionLink>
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
                    notifyDownload("Downloading Press Kit", "hojin-ryoo-press-kit.zip")
                  }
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
