"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  renderHalftoneMoon,
  RESTING_MOON_LIGHT,
} from "@/lib/halftone-moon";

export interface HalftoneMoonIconProps {
  size?: number;
  className?: string;
}

interface LightAnimationState {
  azimuth: number;
  elevation: number;
  hover: number;
  targetAzimuth: number;
  targetElevation: number;
  targetHover: number;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function HalftoneMoonIcon({
  size = 38,
  className = "",
}: HalftoneMoonIconProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const [hydrated, setHydrated] = useState(false);

  const stateRef = useRef<LightAnimationState>({
    azimuth: RESTING_MOON_LIGHT.azimuth,
    elevation: RESTING_MOON_LIGHT.elevation,
    hover: 0,
    targetAzimuth: RESTING_MOON_LIGHT.azimuth,
    targetElevation: RESTING_MOON_LIGHT.elevation,
    targetHover: 0,
  });

  const drawCurrentFrame = useRef<() => void>(() => {});

  useIsomorphicLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const syncBackingStore = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const s = stateRef.current;
      renderHalftoneMoon(ctx, {
        size,
        lightAzimuth: s.azimuth,
        lightElevation: s.elevation,
        hoverIntensity: s.hover,
      });
    };

    drawCurrentFrame.current = draw;
    syncBackingStore();
    draw();

    const markHydrated = window.requestAnimationFrame(() => {
      setHydrated(true);
    });

    const handleResize = () => {
      syncBackingStore();
      draw();
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(markHydrated);
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      window.removeEventListener("resize", handleResize);
    };
  }, [size]);

  const scheduleAnimation = () => {
    if (rafRef.current !== 0) {
      return;
    }

    const tick = () => {
      const s = stateRef.current;
      const ease = 0.14;
      s.azimuth += (s.targetAzimuth - s.azimuth) * ease;
      s.elevation += (s.targetElevation - s.elevation) * ease;
      s.hover += (s.targetHover - s.hover) * ease;

      drawCurrentFrame.current();

      const settled =
        Math.abs(s.targetAzimuth - s.azimuth) < 0.003 &&
        Math.abs(s.targetElevation - s.elevation) < 0.003 &&
        Math.abs(s.targetHover - s.hover) < 0.005;

      if (settled) {
        s.azimuth = s.targetAzimuth;
        s.elevation = s.targetElevation;
        s.hover = s.targetHover;
        drawCurrentFrame.current();
        rafRef.current = 0;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (prefersReducedMotion()) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    stateRef.current.targetAzimuth = nx * 1.28;
    stateRef.current.targetElevation = ny * 0.72;
    stateRef.current.targetHover = 1;
    scheduleAnimation();
  };

  const handlePointerLeave = () => {
    stateRef.current.targetAzimuth = RESTING_MOON_LIGHT.azimuth;
    stateRef.current.targetElevation = RESTING_MOON_LIGHT.elevation;
    stateRef.current.targetHover = 0;
    if (prefersReducedMotion()) {
      stateRef.current.azimuth = RESTING_MOON_LIGHT.azimuth;
      stateRef.current.elevation = RESTING_MOON_LIGHT.elevation;
      stateRef.current.hover = 0;
      drawCurrentFrame.current();
      return;
    }
    scheduleAnimation();
  };

  return (
    <span
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ width: size, height: size }}
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
    >
      {/* Static vector fallback shown only prior to canvas hydration */}
      {!hydrated && (
        <svg
          viewBox="0 0 38 38"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <circle cx="19" cy="19" r="14.5" fill="#181D28" stroke="#E2D8C7" strokeOpacity="0.22" />
          <path
            d="M19 5.5a13.5 13.5 0 1 0 9.8 22.8A11.4 11.4 0 0 1 19 5.5Z"
            fill="#E2D8C7"
            fillOpacity="0.82"
          />
        </svg>
      )}
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        aria-hidden="true"
        style={{ width: size, height: size, imageRendering: "pixelated" }}
        className="relative z-10 block"
      />
    </span>
  );
}
