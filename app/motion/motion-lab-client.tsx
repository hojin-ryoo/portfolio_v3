"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import {
  GlassActionButton,
  GlassButton,
  GlassCard,
  GlassSlideToConfirm,
  GlassTabs,
} from "@/components/liquid-glass";
import {
  pullPage,
  sweepPage,
  type SweepFrom,
  type SweepWave,
} from "@/components/liquid-glass/glass-sweep";
import { gatherPage } from "@/components/liquid-glass/glass-gather";
import {
  MOON_CARD_OPTICS,
  MOON_DENSE_CARD_OPTICS,
  PROFILE,
} from "@/lib/profile";

type VariationId =
  | "optical-aperture"
  | "lunar-wavefront"
  | "prismatic-ring"
  | "gravitational-pull"
  | "horizon-curtain"
  | "slide-portal";

type SimPage = "hub" | "press" | "projects";
type PlaybackSpeed = "1x" | "0.5x" | "0.35x";

interface MotionProposal {
  id: VariationId;
  index: string;
  name: string;
  subtitle: string;
  engineBadge: string;
  gpuCost: "Low" | "Medium" | "WebGL2 Full";
  hubLoadTiming: string;
  transitionTiming: string;
  hubLoadSummary: string;
  transitionSummary: string;
  bestFor: string;
  animClass: string;
  useLetterHero?: boolean;
  useHairlineDraw?: boolean;
  rippleOnLoad?: boolean;
  snapshotFirst?: boolean;
  /** Real WebGL2 sweepPage() direction & palette */
  sweepFrom?: SweepFrom;
  /** null = Liquid Glass official iridescent prism palette; string[] = luminous Moon Haze stops */
  sweepColors?: readonly string[] | null;
  sweepWave?: SweepWave;
  useApertureSwap?: boolean;
  useGatherTransition?: boolean;
  useSlidePortal?: boolean;
  directional?: boolean;
}

/** High-contrast luminous Moon Haze stops so the WebGL2 glass wave pops unmistakably over dark slate */
const LUMINOUS_MOON_HAZE = ["#747883", "#B8B2A8", "#E2D8C7", "#FFFDF8"] as const;

const SPEED_MULTIPLIER: Record<PlaybackSpeed, number> = {
  "1x": 1,
  "0.5x": 2,
  "0.35x": 2.85,
};

const PROPOSALS: MotionProposal[] = [
  {
    id: "optical-aperture",
    index: "01",
    name: "Optical Aperture",
    subtitle: "Letter-by-letter dark-blur reveal + camera rack-focus swap",
    engineBadge: "Liquid Glass CSS · glass-letter + Aperture Blur",
    gpuCost: "Low",
    hubLoadTiming: "1.45 s",
    transitionTiming: "0.95 s",
    hubLoadSummary:
      "Your name materializes letter-by-letter out of deep blur and darkness (48ms/char), then the Snapshot and KPI tiles pull smoothly into sharp optical focus.",
    transitionSummary:
      "True camera rack-focus: the current route visibly blurs out and recedes (380ms), swaps, then locks cleanly back into crisp focus (560ms).",
    bestFor: "Refined, optical-lens feel without full-screen GPU waves.",
    animClass: "mh-anim-optical",
    useLetterHero: true,
    useApertureSwap: true,
  },
  {
    id: "lunar-wavefront",
    index: "02",
    name: "Lunar Wavefront",
    subtitle: "Official Liquid Glass WebGL2 wave sweeping top-to-bottom",
    engineBadge: "WebGL2 · sweepPage(from: 'top') · Moon Haze Pearl",
    gpuCost: "WebGL2 Full",
    hubLoadTiming: "1.55 s",
    transitionTiming: "2.4 s",
    hubLoadSummary:
      "A vertical top-down curtain veil unveils the Hero, Candidate Snapshot, and KPI strip sequentially from the top lunar bloom.",
    transitionSummary:
      "Uses Liquid Glass's real WebGL2 sweepPage() with luminous Moon Haze stops (#747883 → #E2D8C7 → #FFFDF8): the viewport visibly leans in for 580ms, then a thick refractive wave with particles rolls down the screen.",
    bestFor: "Unmistakable signature craft showcasing Liquid Glass's flagship WebGL2 wave.",
    animClass: "mh-anim-lunar-curtain",
    sweepFrom: "top",
    sweepColors: LUMINOUS_MOON_HAZE,
    sweepWave: {
      anticipation: 0.45,
      travel: 2.2,
      amplitude: 38,
      lensWidth: 165,
      aberration: 0.78,
      swell: 26,
      blur: 18,
      strength: 0.96,
      rimStrength: 0.9,
      particleCount: 72,
    },
  },
  {
    id: "prismatic-ring",
    index: "03",
    name: "Prismatic Origin Ring",
    subtitle: "Expanding WebGL2 refractive shockwave out of your click",
    engineBadge: "WebGL2 · sweepPage(from: 'center') · Prism Wave",
    gpuCost: "WebGL2 Full",
    hubLoadTiming: "1.60 s",
    transitionTiming: "2.7 s",
    hubLoadSummary:
      "The Candidate Snapshot lens blooms first in the center, sends a live WebGL2 gatherPage() ripple across the stage, and the Hero + KPI cards bloom outward from scale 0.84.",
    transitionSummary:
      "Fires Liquid Glass's real WebGL2 circular ring (from: 'center') with its signature prismatic palette directly from the button you clicked—expanding outward to reveal the destination page.",
    bestFor: "Dramatic spatial cause-and-effect where the new route erupts out of what you pressed.",
    animClass: "mh-anim-radial",
    snapshotFirst: true,
    rippleOnLoad: true,
    sweepFrom: "center",
    sweepColors: null,
    sweepWave: {
      anticipation: 0.35,
      travel: 2.8,
      amplitude: 34,
      lensWidth: 145,
      aberration: 0.85,
      swell: 24,
      blur: 14,
      strength: 0.92,
      rimStrength: 0.88,
      particleCount: 92,
    },
  },
  {
    id: "gravitational-pull",
    index: "04",
    name: "Gravitational Pull",
    subtitle: "Gooey droplet-merge button + WebGL2 chromatic page-bend",
    engineBadge: "WebGL2 · GlassActionButton + gatherPage() + Elastic Spring",
    gpuCost: "Medium",
    hubLoadTiming: "1.55 s",
    transitionTiming: "1.1 s",
    hubLoadSummary:
      "Pronounced 52px elastic spring-overshoot lift on the Hero, Snapshot, and KPI tiles (150ms stagger), finishing with a live WebGL2 gatherPage() gravitational lens crest.",
    transitionSummary:
      "Uses GlassActionButton's gooey droplet merge while gatherPage() physically bends the surrounding DOM pixels radially with chromatic dispersion as the new view springs upward.",
    bestFor: "Tactile, bouncy WebGL2 physics you feel on every click without a full-screen wipe.",
    animClass: "mh-anim-spring",
    rippleOnLoad: true,
    useGatherTransition: true,
  },
  {
    id: "horizon-curtain",
    index: "05",
    name: "Editorial Horizon Curtain",
    subtitle: "Direction-aware sideways WebGL2 wave synced to GlassTabs",
    engineBadge: "WebGL2 · sweepPage('left' | 'right') + Horizontal Wipe",
    gpuCost: "WebGL2 Full",
    hubLoadTiming: "1.50 s",
    transitionTiming: "2.3 s",
    hubLoadSummary:
      "Architectural horizontal wipe across 64px with masked edges—reading like turning pages in a physical design monograph.",
    transitionSummary:
      "Direction-aware WebGL2 sweepPage(): moving right (Hub → Press → Projects) sends a luminous Moon Haze glass wave from the right edge; moving back sweeps from the left—matching GlassTabs' lens.",
    bestFor: "Cohesive left/right spatial model directly synchronized with the top GlassTabs bar.",
    animClass: "mh-anim-horizon-right",
    directional: true,
    sweepFrom: "right",
    sweepColors: LUMINOUS_MOON_HAZE,
    sweepWave: {
      anticipation: 0.4,
      travel: 2.15,
      amplitude: 36,
      lensWidth: 160,
      aberration: 0.82,
      swell: 24,
      blur: 16,
      strength: 0.95,
      rimStrength: 0.88,
      particleCount: 68,
    },
  },
  {
    id: "slide-portal",
    index: "06",
    name: "Monograph & Slide Portal",
    subtitle: "Masked slot reveal + interactive GlassSlideToConfirm page-pull",
    engineBadge: "WebGL2 · GlassSlideToConfirm + pullPage() + Slot Mask",
    gpuCost: "WebGL2 Full",
    hubLoadTiming: "1.40 s",
    transitionTiming: "Interactive Drag",
    hubLoadSummary:
      "Thin Moon Haze hairline rules draw across first (0→600ms), then headlines and cards rise smoothly out of masked slots—inspired by Apple/Linear launches.",
    transitionSummary:
      "Directly showcases Liquid Glass's signature pullPage() + GlassSlideToConfirm: drag the liquid-glass thumb to physically pull the whole page inward in real time, releasing a Moon Haze wave at the end.",
    bestFor: "Hands-on signature interaction (e.g., unlocking the Press Kit or submitting a booking).",
    animClass: "mh-anim-slot",
    useHairlineDraw: true,
    useSlidePortal: true,
    sweepFrom: "right",
    sweepColors: LUMINOUS_MOON_HAZE,
    sweepWave: {
      anticipation: 0.35,
      travel: 2.2,
      amplitude: 38,
      lensWidth: 160,
      aberration: 0.8,
      strength: 0.94,
      rimStrength: 0.9,
      particleCount: 74,
    },
  },
];

const SIM_NAV_OPTIONS: { value: SimPage; label: string }[] = [
  { value: "hub", label: "Hub" },
  { value: "press", label: "Press Kit" },
  { value: "projects", label: "Projects" },
];

const SIM_ORDER: Record<SimPage, number> = { hub: 0, press: 1, projects: 2 };

function ReplayIcon() {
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
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function ArrowIcon() {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function MotionLabClient() {
  const [selectedId, setSelectedId] = useState<VariationId>("lunar-wavefront");
  const [simPage, setSimPage] = useState<SimPage>("hub");
  const [navDir, setNavDir] = useState<"left" | "right">("right");
  const [loadCycle, setLoadCycle] = useState(1);
  const [speed, setSpeed] = useState<PlaybackSpeed>("1x");
  const [isApertureExiting, setIsApertureExiting] = useState(false);
  const [phaseLabel, setPhaseLabel] = useState<string>("Ready");
  const [lastEvent, setLastEvent] = useState<string>(
    "Click 'Transition → Press Kit' or 'Replay Hub Load' to watch at full human speed (try 0.5× Study to inspect every curve)."
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const snapshotRef = useRef<HTMLDivElement>(null);
  const transitionBtnRef = useRef<HTMLDivElement>(null);
  const slideWrapRef = useRef<HTMLDivElement>(null);

  const proposal =
    PROPOSALS.find((p) => p.id === selectedId) ?? PROPOSALS[0];

  const mult = SPEED_MULTIPLIER[speed];

  // Wire Liquid Glass's real pullPage() onto the GlassSlideToConfirm track for Variation 06
  useEffect(() => {
    if (!proposal.useSlidePortal) return;
    const host = slideWrapRef.current?.querySelector<HTMLElement>(
      "[data-glass-host]"
    );
    if (!host) return;
    return pullPage(host, "right");
  }, [proposal.useSlidePortal, loadCycle]);

  const timingStyle = (delayMs: number, durationMs = 780): CSSProperties =>
    ({
      "--mh-delay": `${Math.round(delayMs * mult)}ms`,
      "--mh-dur": `${Math.round(durationMs * mult)}ms`,
    }) as CSSProperties;

  const fireLoadRipple = () => {
    const el = snapshotRef.current ?? stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    gatherPage(
      { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      { span: Math.min(540, Math.max(320, rect.width * 0.95)), above: 76 }
    );
  };

  const handleReplayHubLoad = () => {
    setIsApertureExiting(false);
    setSimPage("hub");
    setLoadCycle((n) => n + 1);
    setPhaseLabel(`Playing Hub Load (${speed})`);
    setLastEvent(
      `Replaying ${proposal.index} · ${proposal.name} Hub Load at ${speed} speed (${proposal.hubLoadTiming} base).`
    );

    if (proposal.rippleOnLoad) {
      const rippleDelay = proposal.snapshotFirst ? 260 : 540;
      window.setTimeout(fireLoadRipple, Math.round(rippleDelay * mult));
    }
    window.setTimeout(
      () => setPhaseLabel("Settled"),
      Math.round(1600 * mult)
    );
  };

  const runSimulatedTransition = (
    nextPage: SimPage,
    originPoint?: { x: number; y: number }
  ) => {
    if (nextPage === simPage) return;

    const dir = SIM_ORDER[nextPage] >= SIM_ORDER[simPage] ? "right" : "left";
    setNavDir(dir);

    const fallbackRect =
      transitionBtnRef.current?.getBoundingClientRect() ??
      stageRef.current?.getBoundingClientRect();

    const point = originPoint ?? {
      x: fallbackRect
        ? fallbackRect.left + fallbackRect.width / 2
        : window.innerWidth / 2,
      y: fallbackRect
        ? fallbackRect.top + fallbackRect.height / 2
        : window.innerHeight / 2,
    };

    const commit = () => {
      flushSync(() => {
        setSimPage(nextPage);
        setLoadCycle((n) => n + 1);
      });
    };

    // 01 · Optical Aperture: deliberate camera blur-out -> route swap -> focus-in
    if (proposal.useApertureSwap) {
      setPhaseLabel("Rack-Focus Out...");
      setIsApertureExiting(true);
      setLastEvent(
        `01 Optical Aperture: blurring out current route (${Math.round(380 * mult)}ms) → locking focus on /${nextPage}.`
      );
      window.setTimeout(() => {
        setIsApertureExiting(false);
        setSimPage(nextPage);
        setLoadCycle((n) => n + 1);
        setPhaseLabel("Locking Focus...");
        window.setTimeout(
          () => setPhaseLabel("Settled"),
          Math.round(780 * mult)
        );
      }, Math.round(380 * mult));
      return;
    }

    // 02, 03, 05, 06 · Real WebGL2 sweepPage() with tuned WaveStyle & luminous palette
    if (proposal.sweepFrom) {
      const from: SweepFrom = proposal.directional
        ? dir === "right"
          ? "right"
          : "left"
        : proposal.sweepFrom;

      const gatherMs = Math.round(
        (proposal.useSlidePortal ? 220 : 560) * mult
      );
      const snapMs = Math.round(380 * mult);
      const waveTravel = (proposal.sweepWave?.travel ?? 2.2) * mult;

      setPhaseLabel(`Inhaling (${gatherMs}ms) → WebGL2 Wave...`);

      const started = sweepPage({
        at: point,
        under: null,
        from,
        colors: proposal.sweepColors,
        tune: {
          gather: gatherMs,
          snap: snapMs,
          hold: 1.15,
          strike: 1.65,
          letGo: Math.round(320 * mult),
          wave: {
            ...proposal.sweepWave,
            anticipation: (proposal.sweepWave?.anticipation ?? 0.4) * mult,
            travel: waveTravel,
          },
        },
        work: new Promise((resolve) =>
          window.setTimeout(resolve, Math.round(180 * mult))
        ),
        change: commit,
      });

      if (started) {
        setLastEvent(
          `Fired live WebGL2 sweepPage(from: "${from}") at ${speed} speed — watch the viewport inhale, snap, and sweep into /${nextPage}!`
        );
        window.setTimeout(
          () => setPhaseLabel("WebGL2 Wave Sweeping..."),
          gatherMs + snapMs
        );
        window.setTimeout(
          () => setPhaseLabel("Settled"),
          gatherMs + snapMs + Math.round(waveTravel * 850)
        );
        return;
      }
    }

    // 04 · Gravitational Pull: live WebGL2 gatherPage() radial lens bend + spring cascade
    if (proposal.useGatherTransition) {
      setPhaseLabel("Gravitational Ripple...");
      gatherPage(point, { span: 560, above: 76 });
      setLastEvent(
        `Fired live WebGL2 gatherPage() chromatic ripple at (${Math.round(point.x)}, ${Math.round(point.y)}) → spring-lifting /${nextPage}.`
      );
      window.setTimeout(() => {
        setSimPage(nextPage);
        setLoadCycle((n) => n + 1);
      }, Math.round(160 * mult));
      window.setTimeout(
        () => setPhaseLabel("Settled"),
        Math.round(1150 * mult)
      );
      return;
    }

    setSimPage(nextPage);
    setLoadCycle((n) => n + 1);
    setPhaseLabel("Settled");
  };

  const handleSelectVariation = (id: VariationId) => {
    setSelectedId(id);
    setIsApertureExiting(false);
    const chosen = PROPOSALS.find((p) => p.id === id) ?? PROPOSALS[0];
    setSimPage("hub");
    setLoadCycle((n) => n + 1);
    setPhaseLabel(`Playing Hub Load (${speed})`);
    setLastEvent(
      `Selected ${chosen.index} · ${chosen.name} — replaying Hub entrance at ${speed}. Now try "Transition → Press Kit" to see its page turn.`
    );
    if (chosen.rippleOnLoad) {
      const rippleDelay = chosen.snapshotFirst ? 260 : 540;
      window.setTimeout(fireLoadRipple, Math.round(rippleDelay * mult));
    }
    window.setTimeout(
      () => setPhaseLabel("Settled"),
      Math.round(1600 * mult)
    );
  };

  const activeAnimClass =
    proposal.id === "horizon-curtain"
      ? navDir === "right"
        ? "mh-anim-horizon-right"
        : "mh-anim-horizon-left"
      : proposal.animClass;

  const nextCyclePage: SimPage =
    simPage === "hub" ? "press" : simPage === "press" ? "projects" : "hub";

  const nextCycleLabel =
    nextCyclePage === "hub"
      ? "Hub"
      : nextCyclePage === "press"
      ? "Press Kit"
      : "Projects";

  // Delay orchestration tailored per variation so each Hub Load has an unmistakably distinct sequence
  const heroEyebrowDelay = proposal.snapshotFirst ? 340 : 0;
  const heroTitleDelay = proposal.snapshotFirst ? 440 : 90;
  const heroSubDelay = proposal.snapshotFirst ? 600 : 280;
  const heroBodyDelay = proposal.snapshotFirst ? 720 : 400;
  const snapshotDelay = proposal.snapshotFirst ? 40 : 480;
  const kpiBaseDelay = proposal.snapshotFirst ? 640 : 620;
  const kpiStep = proposal.id === "gravitational-pull" ? 150 : 120;

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pt-10 pb-14 sm:px-6 sm:pt-12 lg:px-8">
      {/* HEADER + PLAYBACK SPEED CONTROL */}
      <header className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
            Motion &amp; Transition Lab · 6 Distinct Variations
          </p>
          <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="moon-text-gradient">
              Liquid Glass Animation Proposals
            </span>
          </h1>
          <p className="text-sm leading-relaxed text-[#D2CEC6] sm:text-base">
            Paced for the human eye and wired directly into{" "}
            <code className="text-[#E2D8C7]">liquidglass.onemorethink.dev</code>
            &apos;s real WebGL2 engines (
            <code className="text-[#E2D8C7]">sweepPage</code> waves with
            particles, <code className="text-[#E2D8C7]">gatherPage</code>{" "}
            gravitational ripples,{" "}
            <code className="text-[#E2D8C7]">GlassActionButton</code> droplet
            merges, and <code className="text-[#E2D8C7]">pullPage</code>{" "}
            interactive slide-to-turn). Use <strong>0.5× Study</strong> or{" "}
            <strong>0.35× Slow-Mo</strong> to inspect every curve.
          </p>
        </div>

        {/* Playback Speed Selector */}
        <div className="flex flex-col items-start gap-2 lg:items-end">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#A19E99]">
            Playback Speed (Study Curves)
          </span>
          <GlassTabs<PlaybackSpeed>
            aria-label="Playback speed"
            value={speed}
            onValueChange={setSpeed}
            options={[
              { value: "1x", label: "1× Real" },
              { value: "0.5x", label: "0.5× Study" },
              { value: "0.35x", label: "0.35× Slow-Mo" },
            ]}
            size="sm"
            highlightClassName="bg-[#E2D8C7]/20 border border-[#E2D8C7]/30"
            className="border border-[#E2D8C7]/16 bg-[#222836]/65 backdrop-blur-xl"
          />
        </div>
      </header>

      {/* VARIATION SELECTOR GRID (6 DISTINCT PROPOSALS) */}
      <section
        aria-label="Animation variations"
        className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {PROPOSALS.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectVariation(item.id)}
              className={`group rounded-3xl p-5 text-left transition-all cursor-pointer ${
                isSelected
                  ? "border border-[#E2D8C7]/60 bg-[#3A404E]/70 shadow-[0_18px_46px_-18px_rgba(226,216,199,0.3)]"
                  : "moon-surface moon-surface-hover"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className={isSelected ? "text-[#E2D8C7]" : "text-[#A19E99]"}>
                  {item.index} / VARIATION
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] ${
                    item.gpuCost === "WebGL2 Full"
                      ? "border-[#E2D8C7]/35 bg-[#E2D8C7]/12 text-[#E2D8C7]"
                      : item.gpuCost === "Medium"
                      ? "border-[#A19E99]/35 bg-[#3A404E]/60 text-[#E9E4DB]"
                      : "border-[#747883]/35 bg-[#222836]/60 text-[#C2BEB6]"
                  }`}
                >
                  {item.gpuCost}
                </span>
              </div>

              <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-lg font-semibold text-[#F4F0E8]">
                {item.name}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#C2BEB6]">
                {item.subtitle}
              </p>

              <div className="mt-3.5 flex items-center justify-between border-t border-[#E2D8C7]/10 pt-3 font-mono text-[10px] text-[#A19E99]">
                <span>Load: {item.hubLoadTiming}</span>
                <span>Turn: {item.transitionTiming}</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* INTERACTIVE LIVE PREVIEW STAGE */}
      <section aria-label="Live motion preview stage" className="space-y-4">
        {/* Stage Control Bar */}
        <div className="moon-surface flex flex-col justify-between gap-4 rounded-3xl p-5 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-widest text-[#E2D8C7]">
                {proposal.index} · {proposal.name}
              </span>
              <span className="rounded-full border border-[#E2D8C7]/22 bg-[#222836]/65 px-2.5 py-0.5 font-mono text-[10px] text-[#C2BEB6]">
                {proposal.engineBadge}
              </span>
              <span className="rounded-full border border-[#E2D8C7]/35 bg-[#E2D8C7]/12 px-2.5 py-0.5 font-mono text-[10px] text-[#E2D8C7]">
                {phaseLabel}
              </span>
            </div>
            <p className="font-mono text-xs text-[#A19E99]">{lastEvent}</p>
          </div>

          <div
            ref={transitionBtnRef}
            className="flex flex-wrap items-center gap-3"
          >
            <GlassButton
              size="md"
              material="clear"
              tint={0.45}
              icon={<ReplayIcon />}
              iconPosition="start"
              onClick={handleReplayHubLoad}
              className="border border-[#E2D8C7]/25 bg-[#222836]/65 text-[#F4F0E8]"
            >
              Replay Hub Load
            </GlassButton>

            {proposal.useGatherTransition ? (
              <GlassActionButton
                aria-label={`Transition to ${nextCycleLabel}`}
                material="tinted"
                size="md"
                pendingLabel="Pulling..."
                successLabel={`Loaded ${nextCycleLabel}`}
                resetAfter={1200}
                onAction={() => {
                  const rect =
                    transitionBtnRef.current?.getBoundingClientRect();
                  runSimulatedTransition(nextCyclePage, {
                    x: rect ? rect.right - 80 : window.innerWidth / 2,
                    y: rect ? rect.top + rect.height / 2 : window.innerHeight / 2,
                  });
                  return new Promise((r) =>
                    window.setTimeout(r, Math.round(420 * mult))
                  );
                }}
                className="bg-[#E2D8C7] text-[#222836]"
              >
                Transition → {nextCycleLabel}
              </GlassActionButton>
            ) : (
              <GlassButton
                size="md"
                material="tinted"
                icon={<ArrowIcon />}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  runSimulatedTransition(nextCyclePage, {
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                  });
                }}
                className="bg-[#E2D8C7] text-[#222836]"
              >
                Transition → {nextCycleLabel}
              </GlassButton>
            )}
          </div>
        </div>

        {/* Dedicated Interactive Slide-to-Turn Track for Variation 06 */}
        {proposal.useSlidePortal && (
          <div
            ref={slideWrapRef}
            className="moon-surface flex flex-col items-start justify-between gap-4 rounded-3xl p-5 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-[#E2D8C7]">
                Live pullPage() Demo — Drag Slowly to Feel the Page Bend
              </p>
              <p className="text-xs text-[#C2BEB6]">
                Drag the liquid-glass thumb across the track to physically pull
                the page inward in real time, then release the Moon Haze wave at
                the end.
              </p>
            </div>
            <div className="w-full max-w-xs shrink-0">
              <GlassSlideToConfirm
                size="md"
                resetAfter={1400}
                pendingLabel="Sweeping..."
                successLabel={`Opened ${nextCycleLabel}`}
                fillClassName="bg-[#E2D8C7] text-[#222836]"
                onConfirm={() => {
                  const rect = slideWrapRef.current?.getBoundingClientRect();
                  runSimulatedTransition(nextCyclePage, {
                    x: rect ? rect.right - 40 : window.innerWidth / 2,
                    y: rect ? rect.top + rect.height / 2 : window.innerHeight / 2,
                  });
                }}
              >
                {`Slide to open ${nextCycleLabel}`}
              </GlassSlideToConfirm>
            </div>
          </div>
        )}

        {/* Simulated Viewport Window */}
        <div
          ref={stageRef}
          className="relative overflow-hidden rounded-[32px] border border-[#E2D8C7]/22 bg-[#1D2330]/75 p-5 shadow-[0_28px_80px_-24px_rgba(8,11,18,0.85)] backdrop-blur-xl sm:p-8"
          style={{
            backgroundImage:
              "radial-gradient(55% 65% at 82% 20%, rgba(226, 216, 199, 0.3) 0%, rgba(161, 158, 153, 0.14) 45%, rgba(34, 40, 54, 0) 78%)",
          }}
        >
          {/* Simulated Floating Nav Bar inside the Stage */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2D8C7]/12 pb-5">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-[#E2D8C7]" />
              <span className="font-[family-name:var(--font-outfit)] text-sm font-semibold text-[#F4F0E8]">
                {PROFILE.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#A19E99]">
                Stage Preview · /{simPage === "hub" ? "" : simPage}
              </span>
            </div>

            <GlassTabs<SimPage>
              aria-label="Simulated route navigation"
              value={simPage}
              onValueChange={(next) => {
                const rect = stageRef.current?.getBoundingClientRect();
                runSimulatedTransition(next, {
                  x: rect ? rect.right - 140 : window.innerWidth * 0.72,
                  y: rect ? rect.top + 44 : 120,
                });
              }}
              options={SIM_NAV_OPTIONS}
              size="sm"
              highlightClassName="bg-[#E2D8C7]/20 border border-[#E2D8C7]/30"
              className="border border-[#E2D8C7]/16 bg-[#222836]/75"
            />
          </div>

          {/* SIMULATED ROUTE CONTENT */}
          <div
            key={`${selectedId}-${simPage}-${loadCycle}`}
            className={`min-h-[340px] ${
              isApertureExiting ? "mh-anim-optical-out" : ""
            }`}
            style={
              isApertureExiting ? timingStyle(0, 380) : undefined
            }
          >
            {simPage === "hub" && (
              <div className="space-y-6">
                {proposal.useHairlineDraw && (
                  <div
                    className="mh-anim-hairline h-px w-full bg-gradient-to-r from-[#E2D8C7]/60 via-[#A19E99]/35 to-transparent"
                    style={timingStyle(0, 680)}
                  />
                )}

                <div className="grid items-center gap-6 lg:grid-cols-12">
                  <div className="space-y-3.5 lg:col-span-7">
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99] ${activeAnimClass}`}
                      style={timingStyle(heroEyebrowDelay, 680)}
                    >
                      01 / Personal Hub &amp; Press Kit
                    </p>

                    <h3 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl">
                      {proposal.useLetterHero ? (
                        <span className="inline-flex flex-wrap">
                          {Array.from(PROFILE.name).map((ch, idx) => (
                            <span
                              key={idx}
                              className="mh-anim-letter text-[#F4F0E8]"
                              style={timingStyle(80 + idx * 48, 660)}
                            >
                              {ch === " " ? "\u00A0" : ch}
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span
                          className={`inline-block moon-text-gradient ${activeAnimClass}`}
                          style={timingStyle(heroTitleDelay, 820)}
                        >
                          {PROFILE.name}
                        </span>
                      )}
                    </h3>

                    <p
                      className={`font-mono text-xs text-[#E2D8C7]/90 sm:text-sm ${activeAnimClass}`}
                      style={timingStyle(heroSubDelay, 760)}
                    >
                      {PROFILE.titleLine} · {PROFILE.location} · 6+ Yrs AI &amp;
                      Cloud
                    </p>

                    <p
                      className={`max-w-xl text-sm leading-relaxed text-[#D2CEC6] ${activeAnimClass}`}
                      style={timingStyle(heroBodyDelay, 780)}
                    >
                      {PROFILE.tagline}
                    </p>
                  </div>

                  {/* Simulated Candidate Snapshot GlassCard */}
                  <div
                    ref={snapshotRef}
                    className={`lg:col-span-5 ${activeAnimClass}`}
                    style={timingStyle(snapshotDelay, 860)}
                  >
                    <GlassCard
                      blur={5}
                      tint={0.56}
                      optics={MOON_CARD_OPTICS}
                      className="rounded-3xl p-5"
                    >
                      <div className="flex items-center justify-between gap-3 border-b border-[#E2D8C7]/14 pb-3.5">
                        <div className="flex items-center gap-3">
                          <div className="size-11 overflow-hidden rounded-xl border border-[#E2D8C7]/30">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={PROFILE.assets.headshot}
                              alt={PROFILE.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A19E99]">
                              Candidate Snapshot
                            </p>
                            <p className="font-[family-name:var(--font-outfit)] text-sm font-semibold text-[#F4F0E8]">
                              {PROFILE.name}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border border-[#E2D8C7]/25 bg-[#E2D8C7]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#E2D8C7]">
                          {PROFILE.location}
                        </span>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#D2CEC6]">
                        3 AI-Native Teams (8+ Engineers) · Voice Agents with
                        Memory · CLEX Japan · EmTech 2026
                      </p>
                    </GlassCard>
                  </div>
                </div>

                {proposal.useHairlineDraw && (
                  <div
                    className="mh-anim-hairline h-px w-full bg-gradient-to-r from-[#E2D8C7]/45 via-[#A19E99]/25 to-transparent"
                    style={timingStyle(320, 680)}
                  />
                )}

                {/* Staggered 4 KPI Cards */}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {PROFILE.impactStats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className={activeAnimClass}
                      style={timingStyle(kpiBaseDelay + idx * kpiStep, 780)}
                    >
                      <GlassCard
                        blur={4}
                        tint={0.58}
                        optics={MOON_CARD_OPTICS}
                        className="rounded-2xl p-4"
                      >
                        <p className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-[#E2D8C7]">
                          {stat.metric}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#F4F0E8]">
                          {stat.label}
                        </p>
                      </GlassCard>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {simPage === "press" && (
              <div className="space-y-5">
                {proposal.useHairlineDraw && (
                  <div
                    className="mh-anim-hairline h-px w-full bg-gradient-to-r from-[#E2D8C7]/60 via-[#A19E99]/35 to-transparent"
                    style={timingStyle(0, 620)}
                  />
                )}
                <div
                  className={`space-y-2 ${activeAnimClass}`}
                  style={timingStyle(40, 720)}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
                    Simulated Destination · /press
                  </p>
                  <h3 className="font-[family-name:var(--font-outfit)] text-3xl font-bold text-[#F4F0E8]">
                    {PROFILE.name} — Press Kit &amp; Dossier
                  </h3>
                </div>

                <div
                  className={activeAnimClass}
                  style={timingStyle(200, 780)}
                >
                  <GlassCard
                    blur={6}
                    tint={0.68}
                    optics={MOON_DENSE_CARD_OPTICS}
                    className="rounded-3xl p-6"
                  >
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#E2D8C7]">
                      Approved Short Bio · Third-Person
                    </p>
                    <p className="text-sm leading-relaxed text-[#E9E4DB]">
                      {PROFILE.bios.short}
                    </p>
                  </GlassCard>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {PROFILE.enterpriseHighlights.slice(0, 2).map((item, idx) => (
                    <div
                      key={item.id}
                      className={`moon-surface rounded-2xl p-4 ${activeAnimClass}`}
                      style={timingStyle(380 + idx * 140, 740)}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#E2D8C7]">
                        {item.category}
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-outfit)] text-base font-semibold text-[#F4F0E8]">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {simPage === "projects" && (
              <div className="space-y-5">
                {proposal.useHairlineDraw && (
                  <div
                    className="mh-anim-hairline h-px w-full bg-gradient-to-r from-[#E2D8C7]/60 via-[#A19E99]/35 to-transparent"
                    style={timingStyle(0, 620)}
                  />
                )}
                <div
                  className={`space-y-2 ${activeAnimClass}`}
                  style={timingStyle(40, 720)}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
                    Simulated Destination · /projects
                  </p>
                  <h3 className="font-[family-name:var(--font-outfit)] text-3xl font-bold text-[#F4F0E8]">
                    Projects &amp; Case Studies
                  </h3>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    {
                      title: "Personal Hub & Press Kit Redesign",
                      tag: "WebGL2 · Liquid Glass · Next.js 16",
                    },
                    {
                      title: "TRACE for Cardiac Arrest Prediction",
                      tag: "Deep Learning · Healthcare · UIUC",
                    },
                    {
                      title: "Personal Website v3 — Next.js",
                      tag: "TypeScript · App Router · MDX",
                    },
                  ].map((proj, idx) => (
                    <div
                      key={proj.title}
                      className={`moon-surface rounded-2xl p-5 ${activeAnimClass}`}
                      style={timingStyle(200 + idx * 140, 760)}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#A19E99]">
                        Case Study
                      </p>
                      <p className="mt-2 font-[family-name:var(--font-outfit)] text-base font-semibold text-[#F4F0E8]">
                        {proj.title}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-[#E2D8C7]">
                        {proj.tag}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Selected Proposal Spec Details */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="moon-surface rounded-3xl p-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#E2D8C7]">
              Hub Load Choreography
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#D2CEC6]">
              {proposal.hubLoadSummary}
            </p>
          </div>
          <div className="moon-surface rounded-3xl p-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#E2D8C7]">
              Route Transition Behavior
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#D2CEC6]">
              {proposal.transitionSummary}
            </p>
          </div>
          <div className="moon-surface rounded-3xl p-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#E2D8C7]">
              Recommended Fit
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#D2CEC6]">
              {proposal.bestFor}
            </p>
            <p className="mt-3 font-mono text-[11px] text-[#A19E99]">
              Tip: You can mix &amp; match any Hub Load with any Page Transition
              (and we can dial the final speed tighter or slower once you pick).
            </p>
          </div>
        </div>
      </section>

      {/* COMPARISON MATRIX */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
              Side-by-Side Comparison
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#F4F0E8]">
              All 6 Variations at a Glance
            </h2>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-[#E2D8C7] transition-colors hover:text-white"
          >
            ← Back to Personal Hub
          </Link>
        </div>

        <div className="moon-surface overflow-x-auto rounded-3xl p-4 sm:p-6">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2D8C7]/15 font-mono text-[11px] uppercase tracking-wider text-[#A19E99]">
                <th className="py-3 pr-4">Variation</th>
                <th className="py-3 pr-4">Liquid Glass Engine</th>
                <th className="py-3 pr-4">Hub Load</th>
                <th className="py-3 pr-4">Page Turn</th>
                <th className="py-3">GPU Weight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2D8C7]/10 text-[#D2CEC6]">
              {PROPOSALS.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => handleSelectVariation(row.id)}
                  className={`cursor-pointer transition-colors hover:bg-white/[0.03] ${
                    row.id === selectedId ? "bg-[#E2D8C7]/[0.07]" : ""
                  }`}
                >
                  <td className="py-3.5 pr-4 font-semibold text-[#F4F0E8]">
                    <span className="mr-2 font-mono text-xs text-[#E2D8C7]">
                      {row.index}
                    </span>
                    {row.name}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-[#C2BEB6]">
                    {row.engineBadge}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs">
                    {row.hubLoadTiming}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs">
                    {row.transitionTiming}
                  </td>
                  <td className="py-3.5 font-mono text-xs text-[#E2D8C7]">
                    {row.gpuCost}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
