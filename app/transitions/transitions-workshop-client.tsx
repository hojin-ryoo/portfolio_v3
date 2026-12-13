"use client";

import Link from "next/link";
import { useState } from "react";
import { GlassButton, GlassCard, GlassTabs } from "@/components/liquid-glass";
import { MOON_CARD_OPTICS, MOON_DENSE_CARD_OPTICS } from "@/lib/profile";
import {
  AnimatedHeight,
  DissolveInput,
  IconSwap,
  LearnMoreChevron,
  MatrixLoader,
  NotificationBadge,
  PopNumber,
  ReasoningStream,
  RevealText,
  ShimmerText,
  SuccessCheck,
  TextStateSwap,
  ThinkingStates,
  TiltSurface,
  Tooltip,
  type MatrixVariant,
} from "../components/motion/primitives";
import { useToast } from "../components/motion/toast-provider";
import {
  useRouteTransition,
  type NavTransitionStyle,
} from "../components/motion/page-transition";

const NAV_STYLE_OPTIONS: {
  value: NavTransitionStyle;
  label: string;
  desc: string;
}[] = [
  {
    value: "glide",
    label: "Side-by-Side Glide",
    desc: "Current page glides out horizontally (84px + 8px blur) before the prefetched route enters cleanly from the opposite side.",
  },
  {
    value: "depth",
    label: "Focal Depth",
    desc: "Current page zooms backward into Moon Haze blur while the incoming page rises forward into crisp focus.",
  },
  {
    value: "veil",
    label: "Editorial Veil",
    desc: "A frosted Moon Haze curtain sweeps across below the sticky navbar, swaps the route cleanly, and exits on the far edge.",
  },
];

const SAMPLE_KPIS = ["3 Teams", "20+ POCs", "6+ Years", "4.00 GPA", "100+ Devs"];

const MINI_PAGES = [
  {
    id: "hub",
    label: "Hub",
    title: "Personal Hub & Snapshot",
    body: "Direction-aware slide moves right-to-left when advancing through top tabs and reverses cleanly when stepping back.",
  },
  {
    id: "press",
    label: "Press Kit",
    title: "Press Kit & Bios",
    body: "Pairs spatial route continuity with smooth ResizeObserver bio height morphing and instant toast confirmations.",
  },
  {
    id: "projects",
    label: "Projects",
    title: "Selected Case Studies",
    body: "Pointer-tracked 3D card tilt and chevron arm spread give tactile feedback without slowing down navigation.",
  },
];

const RESIZE_MODES: { value: "compact" | "short" | "full"; label: string }[] = [
  { value: "compact", label: "One-Liner" },
  { value: "short", label: "Short" },
  { value: "full", label: "Extended" },
];

const RESIZE_COPY: Record<"compact" | "short" | "full", string[]> = {
  compact: [
    "Hojin Ryoo is a Senior AI Engineer & Technical Lead building enterprise agentic systems and voice AI platforms.",
  ],
  short: [
    "Hojin Ryoo is a Senior Associate AI Engineer at PwC leading three AI-native teams across web, mobile, desktop, and API surfaces.",
    "He architects multi-agent workflows, voice agents with persistent memory, and executive AI workshops across the US and Japan.",
  ],
  full: [
    "Hojin Ryoo is a Senior Associate AI Engineer at PwC leading three AI-native teams across web, mobile, desktop, and API surfaces.",
    "He architects multi-agent workflows, voice agents with persistent memory, and executive AI workshops across the US and Japan.",
    "Before PwC, he built cloud-native systems at General Motors (top 5% performer) and graduated with a 4.00 GPA in the University of Illinois Urbana-Champaign M.C.S. program.",
  ],
};

const WORKSHOP_THINKING_STATES = [
  "Evaluating agentic graph topology…",
  "Calibrating Moon Haze motion curves…",
  "Streaming dossier context to clipboard…",
  "Verifying reduced-motion guards…",
];

const WORKSHOP_REASONING_LINES = [
  "Stream 01 · texts-reveal (500ms, 3px blur) + number-pop-in (spring overshoot)",
  "Stream 02 · page-side-by-side route awareness + panel-reveal + plus-menu-morph",
  "Stream 03 · desktop mouse-only card-tilt (6.5deg) + ResizeObserver card-resize",
  "Stream 04 · global toast portal + stroke-dashoffset success-check + icon/text swaps",
  "Stream 05 · per-word canvas glow dissolve clear + 4-leg overshoot error shake",
  "Stream 06 · 4x4 matrix-loader dot tables + thinking-states + masked reasoning-stream",
];

const INTEGRATION_MAP = [
  {
    stream: "01 · Editorial Entry & Metric Pop-In",
    recipes: "texts-reveal, number-pop-in, shimmer-text",
    where: "Hero & section headings across all pages, 4 Hub Impact KPI cards, Press Kit word count, Contact sending state",
    href: "/",
    linkLabel: "Inspect on Hub",
  },
  {
    stream: "02 · Spatial Navigation, Tooltips & Morph",
    recipes: "page-side-by-side, panel-reveal, plus-menu-morph, tooltip",
    where: "Direction-aware route transitions in layout-client, mobile nav drawer & morph trigger, Quick Actions Dock, Nav social icons & Footer Moon Haze swatches",
    href: "/projects",
    linkLabel: "Try route slide",
  },
  {
    stream: "03 · Tactile Cards & Adaptive Surfaces",
    recipes: "card-tilt, card-resize, learn-more-hover",
    where: "ProjectCard, BlogCard, Workshop event cards, Affiliations strip, Enterprise AI cards, Press Kit bio card height resize, all editorial CTAs",
    href: "/press#bios",
    linkLabel: "Test bio resize",
  },
  {
    stream: "04 · Live State Swaps, Toasts & Feedback",
    recipes: "text-states-swap, icon-swap, success-check, toast, notification-badge",
    where: "Global Moon Haze toast on every Copy/Download/Submit action, Press Kit bio label swaps, Quick Actions copy icon swap & pop badge",
    href: "/press",
    linkLabel: "Test on Press Kit",
  },
  {
    stream: "05 · Form Ergonomics & Validation Physics",
    recipes: "error-state-shake, input-clear-dissolve, success-check, shimmer-text",
    where: "ContactForm name/email dissolve clear buttons, invalid-field overshoot shake, inline error reveal, shimmer sending & check confirmation",
    href: "/contact",
    linkLabel: "Test on Contact",
  },
  {
    stream: "06 · AI-Native Builder Signatures",
    recipes: "matrix-loader, thinking-states, reasoning-stream",
    where: "Nav Motion Lab badge, Hero Candidate Snapshot live status strip, Press Kit Enterprise AI System Signals ticker",
    href: "/press#enterprise",
    linkLabel: "View System Signals",
  },
];

export default function TransitionsWorkshopClient() {
  const { showToast } = useToast();
  const {
    style: navStyle,
    setStyle: setNavStyle,
    motionMode,
    setMotionMode,
    osReducedMotion,
    navigate,
  } = useRouteTransition();

  // Stream 01 state
  const [revealKey, setRevealKey] = useState(0);
  const [kpiIndex, setKpiIndex] = useState(0);

  // Stream 02 state
  const [miniPageIdx, setMiniPageIdx] = useState(0);
  const [miniDir, setMiniDir] = useState<"right" | "left">("right");
  const [panelOpen, setPanelOpen] = useState(false);

  // Stream 03 state
  const [resizeMode, setResizeMode] = useState<"compact" | "short" | "full">("short");

  // Stream 04 state
  const [swapActive, setSwapActive] = useState(false);
  const [checkKey, setCheckKey] = useState(1);
  const [badgeOpen, setBadgeOpen] = useState(true);

  // Stream 05 state
  const [demoInput, setDemoInput] = useState("hojin@moonhaze.dev");
  const [demoError, setDemoError] = useState<string | undefined>(undefined);
  const [demoShake, setDemoShake] = useState(0);

  // Stream 06 state
  const [matrixRounded, setMatrixRounded] = useState(true);

  const selectMiniPage = (nextIdx: number) => {
    setMiniDir(nextIdx >= miniPageIdx ? "right" : "left");
    setMiniPageIdx(nextIdx);
  };

  const triggerDemoError = () => {
    setDemoError("Validation failed — shake replays cleanly with overshoot.");
    setDemoShake((n) => n + 1);
  };

  const activeMiniPage = MINI_PAGES[miniPageIdx];
  const matrixVariants: MatrixVariant[] = ["scan", "twinkle", "orbit", "pulse"];

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 pt-10 pb-12 sm:px-6 sm:pt-12 lg:px-8">
      {/* HEADER */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2D8C7]/22 bg-[#222836]/70 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2D8C7]">
            <MatrixLoader variant="orbit" rounded />
            <ShimmerText text="transitions.dev · Moon Haze Motion Lab" />
          </span>
          <span className="font-mono text-xs text-[#A19E99]">
            Worktree: feat/transitions-dev · 6 Streams · 20 Recipes
          </span>
        </div>

        <RevealText
          immediate
          staggerMs={60}
          className="max-w-3xl space-y-3"
          lines={[
            <h1
              key="h1"
              className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl"
            >
              <span className="moon-text-gradient">
                Site-Wide Animation Workshop
              </span>
            </h1>,
            <p key="p" className="text-base leading-relaxed text-[#D2CEC6] sm:text-lg">
              Every animation below is adapted from{" "}
              <a
                href="https://transitions.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2D8C7] underline decoration-[#E2D8C7]/40 underline-offset-4 hover:text-white"
              >
                transitions.dev
              </a>
              , tuned to the Moon Haze dark palette, guarded with{" "}
              <code className="text-xs">prefers-reduced-motion</code>, and wired
              live across the entire portfolio.
            </p>,
          ]}
        />

        {/* OS Reduced-Motion Diagnostic Banner (visible whenever Windows/OS reduced motion is active) */}
        {osReducedMotion && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2D8C7]/28 bg-[#E2D8C7]/10 px-4 py-3 text-xs text-[#E9E4DB]">
            <p className="leading-relaxed">
              <strong className="font-mono uppercase tracking-wider text-[#E2D8C7]">
                OS Reduced Motion Detected:
              </strong>{" "}
              Your OS currently reports <code>prefers-reduced-motion: reduce</code>.{" "}
              {motionMode === "force"
                ? "Workshop Full Motion override is active so you can preview every stream live."
                : "Animations are currently paused to honor your OS setting."}
            </p>
            <button
              type="button"
              onClick={() =>
                setMotionMode(motionMode === "force" ? "system" : "force")
              }
              className="shrink-0 rounded-full border border-[#E2D8C7]/35 bg-[#222836]/80 px-3 py-1 font-mono text-[11px] text-[#E2D8C7] transition-colors hover:border-[#E2D8C7]/60 hover:text-white"
            >
              {motionMode === "force"
                ? "Switch to OS Reduced"
                : "Enable Full Motion Preview"}
            </button>
          </div>
        )}

        {/* Quick Stream Jump Links */}
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {[
            { href: "#stream-01", label: "01 Entry & Metrics" },
            { href: "#stream-02", label: "02 Spatial & Nav" },
            { href: "#stream-03", label: "03 Tactile Cards" },
            { href: "#stream-04", label: "04 Swaps & Toasts" },
            { href: "#stream-05", label: "05 Form Physics" },
            { href: "#stream-06", label: "06 AI Signatures" },
            { href: "#integration-map", label: "Site-Wide Map" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-[#E2D8C7]/16 bg-[#222836]/60 px-3.5 py-1.5 text-[#C2BEB6] backdrop-blur-md transition-colors hover:border-[#E2D8C7]/35 hover:text-[#E2D8C7]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      {/* STREAM 01 — Editorial Entry & Metric Pop-In */}
      <section id="stream-01" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              Stream 01 · texts-reveal · number-pop-in · shimmer-text
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
              Editorial Entry &amp; Metric Pop-In
            </h2>
          </div>
          <Link href="/" className="t-learn text-xs font-medium text-[#E2D8C7] hover:text-white">
            <span>See live on Hub</span>
            <LearnMoreChevron />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <GlassCard blur={5} tint={0.58} optics={MOON_CARD_OPTICS} className="flex flex-col justify-between gap-5 rounded-3xl p-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                texts-reveal
              </p>
              <RevealText
                immediate
                playKey={revealKey}
                staggerMs={65}
                className="space-y-1"
                lines={[
                  <span key="l1" className="font-[family-name:var(--font-outfit)] text-lg font-semibold text-[#F4F0E8]">
                    Staggered line arrival
                  </span>,
                  <span key="l2" className="text-sm text-[#C2BEB6]">
                    12px upward glide + 3px blur clear
                  </span>,
                  <span key="l3" className="font-mono text-xs text-[#E2D8C7]/85">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </span>,
                ]}
              />
            </div>
            <GlassButton
              size="sm"
              material="clear"
              tint={0.45}
              onClick={() => setRevealKey((k) => k + 1)}
              className="w-fit border border-[#E2D8C7]/25 bg-[#222836]/60 text-[#E2D8C7]"
            >
              Replay Reveal
            </GlassButton>
          </GlassCard>

          <GlassCard blur={5} tint={0.58} optics={MOON_CARD_OPTICS} className="flex flex-col justify-between gap-5 rounded-3xl p-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                number-pop-in
              </p>
              <p className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight text-[#E2D8C7]">
                <PopNumber value={SAMPLE_KPIS[kpiIndex]} triggerOnView={false} />
              </p>
              <p className="text-xs text-[#C2BEB6]">
                Trailing characters stagger by 70ms with spring overshoot.
              </p>
            </div>
            <GlassButton
              size="sm"
              material="clear"
              tint={0.45}
              onClick={() => setKpiIndex((i) => (i + 1) % SAMPLE_KPIS.length)}
              className="w-fit border border-[#E2D8C7]/25 bg-[#222836]/60 text-[#E2D8C7]"
            >
              Cycle KPI Metric
            </GlassButton>
          </GlassCard>

          <GlassCard blur={5} tint={0.58} optics={MOON_CARD_OPTICS} className="flex flex-col justify-between gap-5 rounded-3xl p-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                shimmer-text
              </p>
              <p className="font-mono text-sm uppercase tracking-[0.18em]">
                <ShimmerText text="01 / Personal Hub & Press Kit" />
              </p>
              <p className="text-xs leading-relaxed text-[#C2BEB6]">
                Two-layer CSS gradient text mask calibrated for dark Moon Haze contrast (#A19E99 → #F7F3EC).
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#8F94A0]">
              Runs continuously · zero JS overhead
            </span>
          </GlassCard>
        </div>
      </section>

      {/* STREAM 02 — Spatial Navigation, Tooltips & Mobile Morph */}
      <section id="stream-02" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              Stream 02 · page-side-by-side · panel-reveal · plus-menu-morph · tooltip
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
              Spatial Navigation, Tooltips &amp; Mobile Morph
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="t-learn text-xs font-medium text-[#E2D8C7] hover:text-white"
          >
            <span>Test real route slide</span>
            <LearnMoreChevron />
          </button>
        </div>

        {/* Live Navbar Page Transition Preset Switcher */}
        <GlassCard
          blur={5}
          tint={0.62}
          optics={MOON_CARD_OPTICS}
          className="rounded-3xl p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#E2D8C7]">
                Live Navbar Page Transition Engine (Deterministic Exit → Swap → Enter)
              </p>
              <p className="text-xs leading-relaxed text-[#C2BEB6]">
                {NAV_STYLE_OPTIONS.find((o) => o.value === navStyle)?.desc} Pick a preset below, then click any tab in the top navigation bar.
              </p>
            </div>
            <GlassTabs<NavTransitionStyle>
              aria-label="Navbar page transition style"
              value={navStyle}
              onValueChange={(next) => {
                setNavStyle(next);
                showToast({
                  title: `Navbar transition: ${
                    NAV_STYLE_OPTIONS.find((o) => o.value === next)?.label
                  }`,
                  description: "Click Hub, Press Kit, Projects, Writing, or Contact to test live",
                });
              }}
              options={NAV_STYLE_OPTIONS.map((o) => ({
                value: o.value,
                label: o.label,
              }))}
              size="sm"
              highlightClassName="bg-[#E2D8C7]/20 border border-[#E2D8C7]/30"
              className="border border-[#E2D8C7]/16 bg-[#222836]/65"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E2D8C7]/12 pt-4">
            <span className="font-mono text-[11px] text-[#A19E99]">
              Quick jump:
            </span>
            {[
              { href: "/", label: "Hub" },
              { href: "/press", label: "Press Kit" },
              { href: "/projects", label: "Projects" },
              { href: "/blog", label: "Writing" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => navigate(item.href)}
                className="rounded-full border border-[#E2D8C7]/18 bg-[#1C212D]/75 px-3 py-1 font-mono text-[11px] text-[#E2D8C7] transition-colors hover:border-[#E2D8C7]/45 hover:text-white"
              >
                {item.label} →
              </button>
            ))}
          </div>
        </GlassCard>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="moon-surface flex flex-col justify-between gap-5 rounded-3xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                page-side-by-side (directional slide)
              </span>
              <div className="flex items-center gap-1.5">
                {MINI_PAGES.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectMiniPage(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                      idx === miniPageIdx
                        ? "border border-[#E2D8C7]/35 bg-[#E2D8C7]/18 text-[#F4F0E8]"
                        : "border border-[#E2D8C7]/12 bg-[#222836]/60 text-[#A19E99] hover:text-[#F4F0E8]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E2D8C7]/14 bg-[#1C212D]/70 p-5">
              <div
                key={`${activeMiniPage.id}-${miniDir}`}
                className={
                  miniDir === "right"
                    ? "t-page-slide-in-right"
                    : "t-page-slide-in-left"
                }
              >
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#E2D8C7]/85">
                  Direction: {miniDir === "right" ? "Forward →" : "← Backward"}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8]">
                  {activeMiniPage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C2BEB6]">
                  {activeMiniPage.body}
                </p>
              </div>
            </div>
          </div>

          <div className="moon-surface flex flex-col justify-between gap-5 rounded-3xl p-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                  plus-menu-morph + panel-reveal
                </span>
                <button
                  type="button"
                  onClick={() => setPanelOpen((v) => !v)}
                  aria-expanded={panelOpen}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2D8C7]/28 bg-[#222836]/80 px-3.5 py-1.5 text-xs font-medium text-[#E2D8C7] transition-colors hover:border-[#E2D8C7]/50 hover:text-white"
                >
                  <span
                    className="t-morph"
                    data-open={panelOpen ? "true" : "false"}
                  >
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" className="size-3.5">
                      <line x1="8" y1="3" x2="8" y2="13" />
                      <line x1="3" y1="8" x2="13" y2="8" />
                    </svg>
                  </span>
                  <span>{panelOpen ? "Close Panel" : "Open Panel"}</span>
                </button>
              </div>

              <div
                data-open={panelOpen ? "true" : "false"}
                aria-hidden={!panelOpen}
                className="t-panel-slide rounded-2xl border border-[#E2D8C7]/20 bg-[#1C212D]/85 p-4 text-xs text-[#D2CEC6]"
              >
                <p className="font-mono uppercase tracking-wider text-[#E2D8C7]">
                  Revealed Drawer Surface
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Decoupled open (380ms) and close (280ms) curves power both the mobile navigation drawer and bottom-right Quick Actions Dock.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[#E2D8C7]/12 pt-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                tooltip:
              </span>
              <Tooltip content="80ms hover delay · 50ms instant exit" placement="top">
                <button
                  type="button"
                  className="rounded-full border border-[#E2D8C7]/20 bg-[#222836]/70 px-3 py-1 text-xs text-[#F4F0E8] hover:border-[#E2D8C7]/45"
                >
                  Hover / Focus Top
                </button>
              </Tooltip>
              <Tooltip content="50% · Moon Haze (#E2D8C7)" placement="bottom">
                <button
                  type="button"
                  className="rounded-full border border-[#E2D8C7]/20 bg-[#222836]/70 px-3 py-1 text-xs text-[#F4F0E8] hover:border-[#E2D8C7]/45"
                >
                  Bottom Swatch
                </button>
              </Tooltip>
            </div>
          </div>
        </div>
      </section>

      {/* STREAM 03 — Tactile Cards & Adaptive Surfaces */}
      <section id="stream-03" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              Stream 03 · card-tilt · card-resize · learn-more-hover
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
              Tactile Cards &amp; Adaptive Surfaces
            </h2>
          </div>
          <Link href="/press#bios" className="t-learn text-xs font-medium text-[#E2D8C7] hover:text-white">
            <span>Test on Press Kit bios</span>
            <LearnMoreChevron />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <TiltSurface maxTilt={8} className="lg:col-span-5">
            <div className="moon-surface moon-surface-hover group flex h-full flex-col justify-between gap-6 rounded-3xl p-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#E2D8C7]/85">
                  card-tilt + learn-more-hover
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-xl font-semibold text-[#F4F0E8]">
                  Move pointer across this surface
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C2BEB6]">
                  Outer hit-box stays flat to prevent edge flicker while the inner card rotates smoothly with a screen-blended Moon Haze light sheen. Mouse-only so mobile scroll is untouched.
                </p>
              </div>
              <div className="border-t border-[#E2D8C7]/12 pt-4">
                <span className="t-learn text-sm font-medium text-[#E2D8C7]">
                  <span>Inspect chevron arm spread</span>
                  <LearnMoreChevron />
                </span>
              </div>
            </div>
          </TiltSurface>

          <GlassCard blur={6} tint={0.64} optics={MOON_DENSE_CARD_OPTICS} className="rounded-3xl p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2D8C7]/14 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                  card-resize (ResizeObserver auto-height)
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#F4F0E8]">
                  Toggle bio length to watch container height morph
                </p>
              </div>
              <GlassTabs<"compact" | "short" | "full">
                aria-label="Workshop resize length"
                value={resizeMode}
                onValueChange={setResizeMode}
                options={RESIZE_MODES}
                size="sm"
                highlightClassName="bg-[#E2D8C7]/20 border border-[#E2D8C7]/30"
                className="border border-[#E2D8C7]/16 bg-[#222836]/65"
              />
            </div>

            <AnimatedHeight>
              <div className="space-y-3 text-sm leading-relaxed text-[#D2CEC6]">
                {RESIZE_COPY[resizeMode].map((para, idx) => (
                  <p key={`${resizeMode}-${idx}`}>{para}</p>
                ))}
              </div>
            </AnimatedHeight>
          </GlassCard>
        </div>
      </section>

      {/* STREAM 04 — Live State Swaps, Toasts & Confirmation Feedback */}
      <section id="stream-04" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              Stream 04 · text-states-swap · icon-swap · success-check · toast · notification-badge
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
              Live State Swaps, Toasts &amp; Confirmation Feedback
            </h2>
          </div>
          <Link href="/press" className="t-learn text-xs font-medium text-[#E2D8C7] hover:text-white">
            <span>Trigger on Press Kit</span>
            <LearnMoreChevron />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="moon-surface flex flex-col justify-between gap-5 rounded-3xl p-6">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                text-states-swap + icon-swap
              </p>
              <div className="flex items-center gap-3 rounded-2xl border border-[#E2D8C7]/16 bg-[#1C212D]/75 px-4 py-3">
                <IconSwap
                  state={swapActive ? "b" : "a"}
                  className="size-5 text-[#E2D8C7]"
                  iconA={
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                    </svg>
                  }
                  iconB={
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="size-4">
                      <path d="M5 12.5L9.8 17.3L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  }
                />
                <TextStateSwap
                  text={swapActive ? "Copied to clipboard" : "Copy approved bio"}
                  className="text-sm font-medium text-[#F4F0E8]"
                />
              </div>
            </div>
            <GlassButton
              size="sm"
              material="clear"
              tint={0.45}
              onClick={() => setSwapActive((s) => !s)}
              className="w-fit border border-[#E2D8C7]/25 bg-[#222836]/60 text-[#E2D8C7]"
            >
              Toggle Swap State
            </GlassButton>
          </div>

          <div className="moon-surface flex flex-col justify-between gap-5 rounded-3xl p-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                success-check + toast
              </p>
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-2xl border border-[#E2D8C7]/28 bg-[#E2D8C7]/12 text-[#E2D8C7]">
                  <SuccessCheck key={checkKey} active className="size-6" />
                </span>
                <p className="text-xs leading-relaxed text-[#C2BEB6]">
                  SVG stroke draw + -18deg settle + subtle vertical bob paired with the global Moon Haze toast.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <GlassButton
                size="sm"
                material="tinted"
                onClick={() => {
                  setCheckKey((k) => k + 1);
                  showToast({
                    title: "Transitions Workshop Toast",
                    description: "Global toast + animated SVG success checkmark",
                  });
                }}
                className="bg-[#E2D8C7] text-[#222836]"
              >
                Fire Toast &amp; Check
              </GlassButton>
            </div>
          </div>

          <div className="moon-surface flex flex-col justify-between gap-5 rounded-3xl p-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                notification-badge
              </p>
              <div className="flex items-center gap-4 pt-1">
                <div className="relative inline-flex rounded-2xl border border-[#E2D8C7]/22 bg-[#1C212D]/80 px-4 py-2.5 font-mono text-xs text-[#F4F0E8]">
                  <span>Press Packet</span>
                  <NotificationBadge open={badgeOpen} label="NEW" />
                </div>
              </div>
              <p className="text-xs text-[#C2BEB6]">
                Slides diagonally and pops with spring overshoot while the trigger stays completely anchored.
              </p>
            </div>
            <GlassButton
              size="sm"
              material="clear"
              tint={0.45}
              onClick={() => setBadgeOpen((v) => !v)}
              className="w-fit border border-[#E2D8C7]/25 bg-[#222836]/60 text-[#E2D8C7]"
            >
              {badgeOpen ? "Hide Badge" : "Pop Badge In"}
            </GlassButton>
          </div>
        </div>
      </section>

      {/* STREAM 05 — Form Ergonomics & Validation Physics */}
      <section id="stream-05" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              Stream 05 · input-clear-dissolve · error-state-shake
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
              Form Ergonomics &amp; Validation Physics
            </h2>
          </div>
          <Link href="/contact" className="t-learn text-xs font-medium text-[#E2D8C7] hover:text-white">
            <span>Test live on Contact</span>
            <LearnMoreChevron />
          </Link>
        </div>

        <GlassCard blur={5} tint={0.6} optics={MOON_CARD_OPTICS} className="rounded-3xl p-6 sm:p-7">
          <div className="grid items-end gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <label
                htmlFor="workshop-dissolve"
                className="block font-mono text-xs uppercase tracking-wider text-[#C2BEB6]"
              >
                Click the × icon to dissolve text with luminous per-word streaks
              </label>
              <DissolveInput
                id="workshop-dissolve"
                name="demo"
                value={demoInput}
                onChange={(val) => {
                  setDemoInput(val);
                  if (demoError) setDemoError(undefined);
                }}
                placeholder="Type anything, then click × to dissolve…"
                error={demoError}
                shakeNonce={demoShake}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pb-6 lg:col-span-5 lg:justify-end">
              <GlassButton
                size="sm"
                material="clear"
                tint={0.45}
                onClick={() => {
                  setDemoInput("Agentic AI Architecture 2026");
                  setDemoError(undefined);
                }}
                className="border border-[#E2D8C7]/25 bg-[#222836]/60 text-[#E2D8C7]"
              >
                Refill Text
              </GlassButton>
              <GlassButton
                size="sm"
                material="clear"
                tint={0.45}
                onClick={triggerDemoError}
                className="border border-red-400/35 bg-red-950/40 text-red-200"
              >
                Trigger Error Shake
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* STREAM 06 — AI-Native Builder Signatures */}
      <section id="stream-06" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              Stream 06 · matrix-loader · thinking-states · reasoning-stream
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
              AI-Native Builder Signatures
            </h2>
          </div>
          <Link href="/press#enterprise" className="t-learn text-xs font-medium text-[#E2D8C7] hover:text-white">
            <span>See live System Signals</span>
            <LearnMoreChevron />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="moon-surface flex flex-col justify-between gap-5 rounded-3xl p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                matrix-loader (4 variants)
              </span>
              <button
                type="button"
                onClick={() => setMatrixRounded((r) => !r)}
                className="rounded-full border border-[#E2D8C7]/20 bg-[#222836]/65 px-2.5 py-1 font-mono text-[10px] text-[#E2D8C7] hover:border-[#E2D8C7]/45"
              >
                {matrixRounded ? "Corners: Rounded" : "Corners: Square"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {matrixVariants.map((variant) => (
                <div
                  key={variant}
                  className="flex items-center gap-3 rounded-2xl border border-[#E2D8C7]/12 bg-[#1C212D]/70 px-4 py-3"
                >
                  <MatrixLoader variant={variant} rounded={matrixRounded} />
                  <span className="font-mono text-xs capitalize text-[#F4F0E8]">
                    {variant}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#E2D8C7]/14 bg-[#1C212D]/70 px-4 py-3">
              <MatrixLoader variant="twinkle" rounded />
              <ThinkingStates
                states={WORKSHOP_THINKING_STATES}
                holdMs={2200}
                className="font-mono text-xs"
              />
            </div>
          </div>

          <div className="moon-surface flex flex-col justify-between gap-4 rounded-3xl p-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                reasoning-stream (masked seamless 2-line stepper)
              </span>
              <span className="font-mono text-[10px] text-[#E2D8C7]/80">
                1.1s hold · 520ms step
              </span>
            </div>

            <div className="rounded-2xl border border-[#E2D8C7]/14 bg-[#181D28]/80 px-4 py-2">
              <ReasoningStream
                lines={WORKSHOP_REASONING_LINES}
                heightClassName="h-36"
                holdMs={1250}
              />
            </div>

            <p className="text-xs leading-relaxed text-[#C2BEB6]">
              Uses a CSS alpha mask (never painted gradients) so the transcript fades cleanly over any Liquid Glass or Moon Haze surface.
            </p>
          </div>
        </div>
      </section>

      {/* SITE-WIDE INTEGRATION MAP */}
      <section id="integration-map" className="scroll-mt-24 space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            Coverage Audit
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
            Where All 6 Streams Live Across the Site
          </h2>
        </div>

        <div className="moon-surface overflow-hidden rounded-3xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2D8C7]/14 bg-[#1B202C]/60 font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                  <th className="px-5 py-3.5">Stream</th>
                  <th className="px-5 py-3.5">transitions.dev Recipes</th>
                  <th className="px-5 py-3.5">Live Integration Points</th>
                  <th className="px-5 py-3.5 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2D8C7]/10">
                {INTEGRATION_MAP.map((row) => (
                  <tr key={row.stream} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-[family-name:var(--font-outfit)] font-semibold text-[#F4F0E8]">
                      {row.stream}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#E2D8C7]">
                      {row.recipes}
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#C2BEB6]">
                      {row.where}
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <Link
                        href={row.href}
                        className="t-learn font-mono text-xs text-[#E2D8C7] hover:text-white"
                      >
                        <span>{row.linkLabel}</span>
                        <LearnMoreChevron />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
