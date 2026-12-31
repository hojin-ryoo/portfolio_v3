"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

/* ============================================================================
 * Helpers
 * ============================================================================ */

function readCssNumber(name: string, fallback: number): number {
  if (typeof window === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name);
  const parsed = parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function createBezierSampler(str: string): (t: number) => number {
  const m = String(str).match(
    /cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/
  );
  if (!m) return (t) => t;
  const [x1, y1, x2, y2] = m.slice(1).map(parseFloat);
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let s = t;
    for (let i = 0; i < 8; i++) {
      const dx = ((ax * s + bx) * s + cx) * s - t;
      const d = (3 * ax * s + 2 * bx) * s + cx;
      if (Math.abs(dx) < 1e-6 || d === 0) break;
      s -= dx / d;
    }
    return ((ay * s + by) * s + cy) * s;
  };
}

/* ============================================================================
 * STREAM 01 — Editorial Entry & Metric Pop-In
 * ============================================================================ */

interface RevealTextProps {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  staggerMs?: number;
  immediate?: boolean;
  playKey?: number;
}

export function RevealText({
  lines,
  className = "",
  lineClassName = "",
  staggerMs = 55,
  immediate = false,
  playKey = 0,
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [isReset, setIsReset] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafA = 0;
    let rafB = 0;
    let observer: IntersectionObserver | null = null;

    const triggerEnter = () => {
      setIsReset(true);
      setVisible(false);
      rafA = window.requestAnimationFrame(() => {
        rafB = window.requestAnimationFrame(() => {
          setIsReset(false);
          setVisible(true);
        });
      });
    };

    if (immediate || typeof IntersectionObserver === "undefined") {
      triggerEnter();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setIsReset(false);
            setVisible(true);
            observer?.disconnect();
          }
        },
        { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
      );
      observer.observe(el);
    }

    return () => {
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
      observer?.disconnect();
    };
  }, [immediate, playKey]);

  return (
    <div
      ref={ref}
      className={`t-stagger ${visible ? "is-visible" : ""} ${
        isReset ? "is-reset" : ""
      } ${className}`}
    >
      {lines.map((line, idx) => (
        <span
          key={idx}
          className={`t-stagger-line ${lineClassName}`}
          style={{ "--d": `${idx * staggerMs}ms` } as CSSProperties}
        >
          {line}
        </span>
      ))}
    </div>
  );
}

interface PopNumberProps {
  value: string | number;
  className?: string;
  triggerOnView?: boolean;
  playKey?: number;
}

export function PopNumber({
  value,
  className = "",
  triggerOnView = true,
  playKey = 0,
}: PopNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [animId, setAnimId] = useState(0);
  const str = String(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!triggerOnView || typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => {
        setAnimId((n) => n + 1);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setAnimId((n) => n + 1);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerOnView, str, playKey]);

  const chars = Array.from(str);
  const len = chars.length;

  return (
    <span
      ref={ref}
      key={`${str}-${animId}-${playKey}`}
      className={`t-digit-group ${animId > 0 ? "is-animating" : ""} ${className}`}
    >
      {chars.map((char, idx) => {
        const fromEnd = len - 1 - idx;
        const staggerAttr =
          fromEnd === 0 ? "2" : fromEnd === 1 ? "1" : undefined;
        return (
          <span
            key={`${idx}-${char}`}
            className="t-digit"
            data-stagger={staggerAttr}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
}

interface ShimmerTextProps {
  text: string;
  className?: string;
}

export function ShimmerText({ text, className = "" }: ShimmerTextProps) {
  return (
    <span className={`t-shimmer ${className}`} data-text={text}>
      {text}
    </span>
  );
}

/* ============================================================================
 * STREAM 02 — Spatial Navigation, Tooltips & Morph
 * ============================================================================ */

interface TooltipProps {
  content: string;
  children: ReactNode;
  placement?: "top" | "bottom" | "top-end" | "bottom-start";
  className?: string;
}

export function Tooltip({
  content,
  children,
  placement = "top",
  className = "",
}: TooltipProps) {
  return (
    <span className={`t-tt-wrap ${className}`}>
      {children}
      <span
        role="tooltip"
        className="t-tt"
        data-placement={placement}
      >
        {content}
      </span>
    </span>
  );
}

/* ============================================================================
 * STREAM 03 — Tactile Cards & Adaptive Surfaces
 * ============================================================================ */

interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
  cardClassName?: string;
  maxTilt?: number;
  glare?: boolean;
}

export function TiltSurface({
  children,
  className = "",
  cardClassName = "",
  maxTilt = 6.5,
  glare = true,
}: TiltSurfaceProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const wrap = wrapRef.current;
    const card = cardRef.current;
    if (!wrap || !card) return;

    const r = wrap.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));

    card.classList.add("is-tilting");
    card.style.setProperty("--tilt-rx", `${(-ny * maxTilt).toFixed(2)}deg`);
    card.style.setProperty("--tilt-ry", `${(nx * maxTilt).toFixed(2)}deg`);
    card.style.setProperty("--tilt-gx", `${(((nx + 1) / 2) * 100).toFixed(1)}%`);
    card.style.setProperty("--tilt-gy", `${(((ny + 1) / 2) * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.classList.remove("is-tilting");
    card.style.setProperty("--tilt-rx", "0deg");
    card.style.setProperty("--tilt-ry", "0deg");
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`t-tilt ${className}`}
    >
      <div ref={cardRef} className={`t-tilt-card ${cardClassName}`}>
        {children}
        {glare && <div className="t-tilt-glare" aria-hidden="true" />}
      </div>
    </div>
  );
}

interface AnimatedHeightProps {
  children: ReactNode;
  className?: string;
}

export function AnimatedHeight({ children, className = "" }: AnimatedHeightProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number | "auto">("auto");

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const next = Math.ceil(entry.contentRect.height);
      setHeight(next);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      className={`t-resize ${className}`}
      style={{ height: height === "auto" ? "auto" : `${height}px` }}
    >
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

export function LearnMoreChevron({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      className={`t-learn-chevron ${className}`}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="t-learn-arm-top"
        d="M6.25 3.75L10.5 8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        className="t-learn-arm-bot"
        d="M10.5 8L6.25 12.25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ============================================================================
 * STREAM 04 — Live State Swaps, Toasts & Confirmation Feedback
 * ============================================================================ */

interface TextStateSwapProps {
  text: string;
  className?: string;
}

export function TextStateSwap({ text, className = "" }: TextStateSwapProps) {
  const [displayed, setDisplayed] = useState(text);
  const [phase, setPhase] = useState<"idle" | "exit" | "enter-start">("idle");
  const prevTextRef = useRef(text);

  useEffect(() => {
    if (text === prevTextRef.current) return;
    prevTextRef.current = text;

    const dur = readCssNumber("--text-swap-dur", 150);
    let rafA = 0;
    let rafB = 0;
    const t0 = window.setTimeout(() => {
      setPhase("exit");
    }, 0);

    const t1 = window.setTimeout(() => {
      setDisplayed(text);
      setPhase("enter-start");
      rafA = window.requestAnimationFrame(() => {
        rafB = window.requestAnimationFrame(() => {
          setPhase("idle");
        });
      });
    }, dur);

    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
    };
  }, [text]);

  const phaseClass =
    phase === "exit"
      ? "is-exit"
      : phase === "enter-start"
      ? "is-enter-start"
      : "";

  return <span className={`t-text-swap ${phaseClass} ${className}`}>{displayed}</span>;
}

interface IconSwapProps {
  state: "a" | "b";
  iconA: ReactNode;
  iconB: ReactNode;
  className?: string;
}

export function IconSwap({ state, iconA, iconB, className = "" }: IconSwapProps) {
  return (
    <span className={`t-icon-swap ${className}`} data-state={state}>
      <span className="t-icon" data-icon="a">
        {iconA}
      </span>
      <span className="t-icon" data-icon="b">
        {iconB}
      </span>
    </span>
  );
}

interface SuccessCheckProps {
  active?: boolean;
  className?: string;
}

export function SuccessCheck({ active = true, className = "size-4" }: SuccessCheckProps) {
  const [state, setState] = useState<"idle" | "in">("idle");

  useEffect(() => {
    let rafA = 0;
    let rafB = 0;

    if (!active) {
      rafA = window.requestAnimationFrame(() => setState("idle"));
    } else {
      rafA = window.requestAnimationFrame(() => {
        rafB = window.requestAnimationFrame(() => setState("in"));
      });
    }

    return () => {
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
    };
  }, [active]);

  return (
    <svg
      className={`t-success-check ${className}`}
      data-state={state}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12.5L9.8 17.3L19 7.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface NotificationBadgeProps {
  open?: boolean;
  label?: ReactNode;
  className?: string;
  dotClassName?: string;
}

export function NotificationBadge({
  open = true,
  label,
  className = "",
  dotClassName = "",
}: NotificationBadgeProps) {
  return (
    <span className={`t-badge ${className}`} data-open={open ? "true" : "false"}>
      <span
        className={`t-badge-dot min-w-4 rounded-full bg-[#E2D8C7] px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none text-[#222836] shadow-[0_4px_12px_rgba(226,216,199,0.45)] ${dotClassName}`}
      >
        {label ?? ""}
      </span>
    </span>
  );
}

/* ============================================================================
 * STREAM 05 — Form Ergonomics & Validation Physics (Dissolve + Error Shake)
 * ============================================================================ */

interface DissolveInputProps {
  id: string;
  name: string;
  type?: "text" | "email";
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
  error?: string;
  shakeNonce?: number;
  required?: boolean;
}

export function DissolveInput({
  id,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  shakeNonce = 0,
  required = false,
}: DissolveInputProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const mirrorRef = useRef<HTMLDivElement | null>(null);
  const pholdRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const clearingRef = useRef(false);
  const [isClearing, setIsClearing] = useState(false);

  // Trigger horizontal overshoot shake whenever shakeNonce increments
  useEffect(() => {
    if (shakeNonce <= 0) return;
    const inputWrap = wrapRef.current;
    if (!inputWrap) return;

    inputWrap.classList.remove("is-shaking");
    void inputWrap.offsetWidth;
    inputWrap.classList.add("is-shaking");

    const shakeMs =
      readCssNumber("--shake-dur-a", 80) * 2 +
      readCssNumber("--shake-dur-b", 60) * 2;
    const timer = window.setTimeout(() => {
      inputWrap.classList.remove("is-shaking");
    }, shakeMs + 30);

    return () => window.clearTimeout(timer);
  }, [shakeNonce]);

  const handleClear = () => {
    if (clearingRef.current || !value) return;
    const input = inputRef.current;
    const mirror = mirrorRef.current;
    const phold = pholdRef.current;
    const glow = glowRef.current;
    const wrap = wrapRef.current;
    if (!input || !mirror || !phold || !glow || !wrap) {
      onChange("");
      return;
    }

    const reduced =
      document.documentElement.dataset.motion !== "force" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onChange("");
      input.focus({ preventScroll: true });
      return;
    }

    clearingRef.current = true;
    setIsClearing(true);
    const keepFocus = document.activeElement === input;
    const captured = value.replace(/ /g, "\u00a0");
    mirror.textContent = captured;

    // Build per-word warm Moon Haze light streak using canvas measurement
    const canvas = document.createElement("canvas").getContext("2d");
    if (canvas) {
      const cs = getComputedStyle(input);
      canvas.font = cs.font;
      const w = wrap.clientWidth || 320;
      const padLeft = parseFloat(cs.paddingLeft) || 16;
      const spread = readCssNumber("--glow-spread", 1.5);
      const layers: string[] = [];
      let x = 0;
      captured.split(/(\s+)/).forEach((seg) => {
        const segW = canvas.measureText(seg).width;
        if (seg.trim()) {
          const cx = padLeft + x + segW / 2;
          const hw = Math.max(segW * 0.45, 8) * spread;
          const stops: [number, number, number, number][] = [
            [0, 0.8, 7, 0.28],
            [hw * 0.45, 0.55, 8, 0.22],
            [-hw * 0.4, 0.65, 6, 0.18],
            [hw * 0.15, 0.9, 5, 0.15],
          ];
          stops.forEach(([dx, rwm, rh, a]) => {
            const lx = (((cx + dx) / w) * 100).toFixed(2);
            layers.push(
              `radial-gradient(ellipse ${Math.max(hw * rwm, 2).toFixed(1)}px ${rh}px at ${lx}% 100%, rgba(226,216,199,${a}), transparent)`
            );
          });
        }
        x += segW;
      });
      glow.style.background = layers.join(", ");
    }

    const total = readCssNumber("--clear-dur", 900);
    const outDur = readCssNumber("--clear-out-dur", 380);
    const inDur = readCssNumber("--clear-in-dur", 380);
    const outFly = readCssNumber("--clear-out-fly", 12);
    const inFly = readCssNumber("--clear-in-fly", 12);
    const blur = readCssNumber("--clear-blur", 2);
    const delay = readCssNumber("--glow-delay", 40);
    const peakAt = readCssNumber("--glow-peak-at", 0.16);
    const gOp = readCssNumber("--glow-opacity", 0.82);
    const rootStyle = getComputedStyle(document.documentElement);
    const easeOut = createBezierSampler(rootStyle.getPropertyValue("--clear-out-ease"));
    const easeIn = createBezierSampler(rootStyle.getPropertyValue("--clear-in-ease"));

    onChange("");
    glow.style.opacity = "0";
    phold.style.transform = `translateY(-${inFly}px)`;
    phold.style.opacity = "0.75";
    phold.style.filter = `blur(${blur}px)`;

    const t0 = performance.now();
    const tick = (now: number) => {
      const el = now - t0;
      const eo = easeOut(Math.min(1, el / outDur));
      mirror.style.transform = `translateY(${(eo * outFly).toFixed(1)}px)`;
      mirror.style.opacity = (1 - eo).toFixed(3);
      mirror.style.filter = `blur(${(eo * blur).toFixed(1)}px)`;

      const ei = easeIn(Math.min(1, el / inDur));
      phold.style.transform = `translateY(${(-inFly + ei * inFly).toFixed(1)}px)`;
      phold.style.opacity = (0.75 + ei * 0.25).toFixed(3);
      phold.style.filter = `blur(${(blur - ei * blur).toFixed(1)}px)`;

      let g = 0;
      if (el > delay) {
        const gp = Math.min(1, (el - delay) / Math.max(1, total - delay));
        g = gp < peakAt ? gp / peakAt : 1 - (gp - peakAt) / (1 - peakAt);
      }
      glow.style.opacity = (g * gOp).toFixed(3);

      if (el < total) {
        window.requestAnimationFrame(tick);
      } else {
        clearingRef.current = false;
        setIsClearing(false);
        mirror.style.cssText = "";
        phold.style.cssText = "";
        mirror.textContent = "";
        glow.style.opacity = "0";
        glow.style.background = "";
        if (keepFocus) {
          window.requestAnimationFrame(() => input.focus({ preventScroll: true }));
        }
      }
    };
    window.requestAnimationFrame(tick);
  };

  const hasError = Boolean(error);

  return (
    <div className={`t-input-wrap ${hasError ? "is-error" : ""}`}>
      <div
        ref={wrapRef}
        className={`t-input t-clear mt-2 flex items-center rounded-2xl border border-[#E2D8C7]/18 bg-[#1C212D]/75 transition-colors focus-within:border-[#E2D8C7]/55 ${
          hasError ? "is-error" : ""
        } ${isClearing ? "is-clearing" : ""}`}
      >
        <input
          ref={inputRef}
          type={type}
          id={id}
          name={name}
          required={required}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isClearing ? "" : placeholder}
          className="w-full bg-transparent py-3 pr-10 pl-4 text-sm text-[#F4F0E8] placeholder-[#8F94A0] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        />

        <div
          ref={mirrorRef}
          aria-hidden="true"
          className="t-clear-mirror pr-10 pl-4 text-sm text-[#F4F0E8]"
        />
        <div
          ref={pholdRef}
          aria-hidden="true"
          className="t-clear-placeholder pr-10 pl-4 text-sm text-[#8F94A0]"
        >
          {placeholder}
        </div>
        <div ref={glowRef} aria-hidden="true" className="t-clear-glow" />

        {value.length > 0 && !disabled && (
          <button
            type="button"
            onPointerDown={(e) => {
              if (document.activeElement === inputRef.current) e.preventDefault();
            }}
            onClick={handleClear}
            aria-label={`Clear ${name}`}
            className="absolute right-2.5 z-10 inline-flex size-6 items-center justify-center rounded-full border border-[#E2D8C7]/15 bg-[#222836]/80 text-[#A19E99] transition-colors hover:border-[#E2D8C7]/35 hover:text-[#F4F0E8]"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3">
              <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      <p className="t-error-msg mt-1.5 font-mono text-[11px] text-red-300">
        {error ?? "\u00A0"}
      </p>
    </div>
  );
}

/* ============================================================================
 * STREAM 06 — AI-Native Builder Signatures
 * ============================================================================ */

const MATRIX_CORNERS = [0, 3, 12, 15];
const MATRIX_RING = [1, 2, 7, 11, 14, 13, 8, 4];
const MATRIX_INNER = [5, 6, 9, 10];
const MATRIX_TWINKLE = [7, 2, 11, 5, 14, 9, 0, 12, 3, 15, 6, 10, 13, 1, 8, 4];

export type MatrixVariant = "scan" | "twinkle" | "orbit" | "pulse";

interface MatrixLoaderProps {
  variant?: MatrixVariant;
  rounded?: boolean;
  cycleMs?: number;
  className?: string;
}

export function MatrixLoader({
  variant = "orbit",
  rounded = true,
  cycleMs = 1200,
  className = "",
}: MatrixLoaderProps) {
  return (
    <span
      className={`t-matrix ${className}`}
      data-variant={variant}
      aria-hidden="true"
    >
      {Array.from({ length: 16 }).map((_, idx) => {
        const col = idx % 4;
        if (rounded && MATRIX_CORNERS.includes(idx)) {
          return <i key={idx} className="is-gap" />;
        }

        let delay = 0;
        let steady = false;

        if (variant === "scan") {
          delay = Math.round(col * (cycleMs / 10));
        } else if (variant === "twinkle") {
          delay = Math.round(MATRIX_TWINKLE[idx] * (cycleMs / 16));
        } else if (variant === "orbit") {
          const ringIdx = MATRIX_RING.indexOf(idx);
          if (ringIdx !== -1) {
            delay = Math.round(ringIdx * (cycleMs / 8));
          } else {
            steady = true;
          }
        } else if (variant === "pulse") {
          const ring = MATRIX_INNER.includes(idx) ? 0 : 1;
          delay = Math.round(ring * (cycleMs * 0.16));
        }

        return (
          <i
            key={idx}
            style={
              steady
                ? { animation: "none" }
                : ({ "--d": delay } as CSSProperties)
            }
          />
        );
      })}
    </span>
  );
}

interface ThinkingStatesProps {
  states: string[];
  holdMs?: number;
  className?: string;
}

export function ThinkingStates({
  states,
  holdMs = 2400,
  className = "",
}: ThinkingStatesProps) {
  const longest = states.reduce((a, b) => (b.length > a.length ? b : a), states[0] ?? "");
  const [index, setIndex] = useState(0);
  const [exitingText, setExitingText] = useState<string | null>(null);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    if (states.length <= 1) return;

    let timerHold = 0;
    let timerGap = 0;
    let timerCleanup = 0;

    const swap = readCssNumber("--think-swap", 160);
    const gap = readCssNumber("--think-gap", 50);

    timerHold = window.setTimeout(() => {
      setExitingText(states[index]);
      setEntering(true);
      setIndex((prev) => (prev + 1) % states.length);

      timerGap = window.setTimeout(() => {
        setEntering(false);
      }, Math.max(20, gap));

      timerCleanup = window.setTimeout(() => {
        setExitingText(null);
      }, swap + gap + 30);
    }, holdMs);

    return () => {
      window.clearTimeout(timerHold);
      window.clearTimeout(timerGap);
      window.clearTimeout(timerCleanup);
    };
  }, [index, states, holdMs]);

  const currentText = states[index] ?? "";

  return (
    <span className={`t-think ${className}`} role="status">
      <span className="t-think-sizer" aria-hidden="true">
        {longest}
      </span>
      {exitingText && (
        <span
          className="t-think-text is-exit"
          data-text={exitingText}
          aria-hidden="true"
        >
          {exitingText}
        </span>
      )}
      <span
        key={index}
        className={`t-think-text ${entering ? "is-enter-start" : ""}`}
        data-text={currentText}
      >
        {currentText}
      </span>
    </span>
  );
}

interface ReasoningStreamProps {
  lines: string[];
  heightClassName?: string;
  className?: string;
  holdMs?: number;
}

export function ReasoningStream({
  lines,
  heightClassName = "h-28",
  className = "",
  holdMs = 1200,
}: ReasoningStreamProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    const copyEl = copyRef.current;
    if (!scrollEl || !copyEl) return;

    const reduced =
      document.documentElement.dataset.motion !== "force" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let offset = 0;
    let holdTimer = 0;
    let wrapTimer = 0;
    let cancelled = false;

    const step = () => {
      if (cancelled) return;
      holdTimer = window.setTimeout(() => {
        if (cancelled) return;
        const firstLine = copyEl.querySelector("p");
        const lineH = firstLine
          ? parseFloat(getComputedStyle(firstLine).lineHeight) || 20
          : 20;
        const stepLines = readCssNumber("--reason-lines", 2);
        const dur = readCssNumber("--reason-step", 520);
        const ease =
          getComputedStyle(document.documentElement)
            .getPropertyValue("--reason-ease")
            .trim() || "cubic-bezier(0.22, 1, 0.36, 1)";

        offset += lineH * stepLines;
        scrollEl.style.transition = `transform ${dur}ms ${ease}`;
        scrollEl.style.transform = `translateY(${-offset}px)`;

        wrapTimer = window.setTimeout(() => {
          if (cancelled) return;
          const copyH = copyEl.offsetHeight;
          if (copyH > 0 && offset >= copyH) {
            offset -= copyH;
            scrollEl.style.transition = "none";
            scrollEl.style.transform = `translateY(${-offset}px)`;
            void scrollEl.offsetWidth;
          }
          step();
        }, dur + 35);
      }, holdMs);
    };

    step();

    return () => {
      cancelled = true;
      window.clearTimeout(holdTimer);
      window.clearTimeout(wrapTimer);
    };
  }, [lines, holdMs]);

  return (
    <div className={`t-reason ${heightClassName} ${className}`}>
      <div className="t-reason-viewport">
        <div ref={scrollRef} className="t-reason-scroll">
          <div ref={copyRef} className="t-reason-text space-y-1.5 py-2">
            {lines.map((line, idx) => (
              <p
                key={`a-${idx}`}
                className="font-mono text-xs leading-5 text-[#C2BEB6]"
              >
                <span className="mr-2 text-[#E2D8C7]/60">›</span>
                {line}
              </p>
            ))}
          </div>
          <div className="t-reason-text space-y-1.5 py-2" aria-hidden="true">
            {lines.map((line, idx) => (
              <p
                key={`b-${idx}`}
                className="font-mono text-xs leading-5 text-[#C2BEB6]"
              >
                <span className="mr-2 text-[#E2D8C7]/60">›</span>
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
