"use client";

import Link, { type LinkProps } from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export type NavTransitionStyle = "glide" | "depth" | "veil";
export type NavDirection = "forward" | "backward";
export type MotionMode = "force" | "system";
type TransitionPhase = "idle" | "exiting" | "waiting" | "entering";

export function isReducedMotionActive(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.dataset.motion === "force") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const EXIT_DURATION_MS = 230;
const ENTER_DURATION_MS = 480;
const SWAP_FAILSAFE_MS = 1200;

const PREFETCH_ROUTES = [
  "/",
  "/press",
  "/projects",
  "/blog",
  "/contact",
  "/transitions",
] as const;

export function getRouteOrder(pathname: string): number {
  const clean = pathname.split("#")[0]?.split("?")[0] || "/";
  if (clean === "/") return 0;
  if (clean.startsWith("/press") || clean.startsWith("/about")) return 1;
  if (clean.startsWith("/projects")) return 2;
  if (clean.startsWith("/blog")) return 3;
  if (clean.startsWith("/contact")) return 4;
  if (clean.startsWith("/transitions")) return 5;
  return 6;
}

interface RouteTransitionContextValue {
  navigate: (href: string) => void;
  style: NavTransitionStyle;
  setStyle: (style: NavTransitionStyle) => void;
  motionMode: MotionMode;
  setMotionMode: (mode: MotionMode) => void;
  osReducedMotion: boolean;
  phase: TransitionPhase;
  direction: NavDirection;
  isTransitioning: boolean;
  pendingPath: string | null;
}

const RouteTransitionContext = createContext<RouteTransitionContextValue | null>(
  null
);

export function useRouteTransition(): RouteTransitionContextValue {
  const ctx = useContext(RouteTransitionContext);
  const router = useRouter();
  if (!ctx) {
    return {
      navigate: (href: string) => router.push(href),
      style: "glide",
      setStyle: () => {},
      motionMode: "force",
      setMotionMode: () => {},
      osReducedMotion: false,
      phase: "idle",
      direction: "forward",
      isTransitioning: false,
      pendingPath: null,
    };
  }
  return ctx;
}

export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [style, setStyleState] = useState<NavTransitionStyle>("glide");
  const [motionMode, setMotionModeState] = useState<MotionMode>("force");
  const [osReducedMotion, setOsReducedMotion] = useState(false);
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [direction, setDirection] = useState<NavDirection>("forward");
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  const exitTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);
  const failsafeTimerRef = useRef<number | null>(null);
  const rafARef = useRef<number>(0);
  const rafBRef = useRef<number>(0);
  const lastPathnameRef = useRef<string>(pathname);
  const awaitingSwapRef = useRef<boolean>(false);

  const clearTimers = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    if (failsafeTimerRef.current !== null) {
      window.clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = null;
    }
    window.cancelAnimationFrame(rafARef.current);
    window.cancelAnimationFrame(rafBRef.current);
  }, []);

  // Load persisted style & motion mode preference, and detect OS prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncOs = () => setOsReducedMotion(mq.matches);
    const rafOs = window.requestAnimationFrame(syncOs);
    mq.addEventListener?.("change", syncOs);

    let rafPrefs = 0;
    try {
      const savedStyle = window.localStorage.getItem("moon-haze-nav-transition");
      const savedMode = window.localStorage.getItem("moon-haze-motion-mode");
      rafPrefs = window.requestAnimationFrame(() => {
        if (savedStyle === "glide" || savedStyle === "depth" || savedStyle === "veil") {
          setStyleState(savedStyle);
        }
        if (savedMode === "force" || savedMode === "system") {
          setMotionModeState(savedMode);
        }
      });
    } catch {
      // ignore storage errors
    }

    return () => {
      window.cancelAnimationFrame(rafOs);
      window.cancelAnimationFrame(rafPrefs);
      mq.removeEventListener?.("change", syncOs);
    };
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motionMode;
    try {
      window.localStorage.setItem("moon-haze-motion-mode", motionMode);
    } catch {
      // ignore storage errors
    }
  }, [motionMode]);

  useEffect(() => {
    document.documentElement.dataset.navStyle = style;
    try {
      window.localStorage.setItem("moon-haze-nav-transition", style);
    } catch {
      // ignore storage errors
    }
  }, [style]);

  useEffect(() => {
    document.documentElement.dataset.navDir = direction;
  }, [direction]);

  // Prefetch all primary routes on mount for instant swap after exit animation
  useEffect(() => {
    PREFETCH_ROUTES.forEach((route) => {
      router.prefetch(route);
    });
  }, [router]);

  // When pathname commits, scroll to top and run the smooth Enter phase
  useLayoutEffect(() => {
    if (lastPathnameRef.current === pathname) return;

    const prevOrder = getRouteOrder(lastPathnameRef.current);
    const nextOrder = getRouteOrder(pathname);
    const inferredDir: NavDirection =
      nextOrder >= prevOrder ? "forward" : "backward";

    lastPathnameRef.current = pathname;

    // Scroll to top unless navigating to an explicit hash anchor
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    if (failsafeTimerRef.current !== null) {
      window.clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = null;
    }

    const reduced = isReducedMotionActive();

    if (reduced) {
      awaitingSwapRef.current = false;
      rafARef.current = window.requestAnimationFrame(() => {
        setPhase("idle");
        setPendingPath(null);
      });
      return;
    }

    // If navigation came from browser back/forward or a plain <Link>, park at waiting first
    const wasControlled = awaitingSwapRef.current;
    awaitingSwapRef.current = false;

    if (!wasControlled) {
      document.documentElement.dataset.navDir = inferredDir;
    }

    // Two animation frames guarantee the browser paints the incoming route at the parked
    // offset (opacity 0) BEFORE smoothly transitioning it to resting (opacity 1, translate 0).
    rafARef.current = window.requestAnimationFrame(() => {
      if (!wasControlled) {
        setDirection(inferredDir);
        setPhase("waiting");
      }
      rafBRef.current = window.requestAnimationFrame(() => {
        setPhase("entering");
        setPendingPath(null);

        enterTimerRef.current = window.setTimeout(() => {
          setPhase("idle");
        }, ENTER_DURATION_MS + 40);
      });
    });
  }, [pathname]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const setStyle = useCallback((next: NavTransitionStyle) => {
    setStyleState(next);
  }, []);

  const setMotionMode = useCallback((next: MotionMode) => {
    setMotionModeState(next);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const [cleanTarget, hash] = href.split("#");
      const normalizedTarget = (cleanTarget || "/").split("?")[0] || "/";

      // Same route without hash -> smooth scroll to top
      if (normalizedTarget === pathname) {
        if (hash) {
          const targetEl = document.getElementById(hash);
          targetEl?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      clearTimers();

      const prevOrder = getRouteOrder(pathname);
      const nextOrder = getRouteOrder(normalizedTarget);
      const nextDir: NavDirection =
        nextOrder >= prevOrder ? "forward" : "backward";

      document.documentElement.dataset.navDir = nextDir;
      document.documentElement.dataset.navStyle = style;

      const reduced = isReducedMotionActive();

      if (reduced) {
        setDirection(nextDir);
        router.push(href);
        return;
      }

      // Phase 1: Exit current page visibly before swapping routes
      setDirection(nextDir);
      setPendingPath(href);
      setPhase("exiting");
      awaitingSwapRef.current = true;

      exitTimerRef.current = window.setTimeout(() => {
        // Phase 2: Park invisible stage at incoming start edge & push prefetched route
        setPhase("waiting");
        router.push(href);

        // Failsafe in case navigation is cancelled or identical
        failsafeTimerRef.current = window.setTimeout(() => {
          awaitingSwapRef.current = false;
          setPhase("idle");
          setPendingPath(null);
        }, SWAP_FAILSAFE_MS);
      }, EXIT_DURATION_MS);
    },
    [pathname, router, style, clearTimers]
  );

  const isTransitioning = phase !== "idle";

  return (
    <RouteTransitionContext.Provider
      value={{
        navigate,
        style,
        setStyle,
        motionMode,
        setMotionMode,
        osReducedMotion,
        phase,
        direction,
        isTransitioning,
        pendingPath,
      }}
    >
      {/* Top luminous progress sweep (only mounted while transitioning) */}
      {isTransitioning && (
        <div
          aria-hidden="true"
          data-glass-skip=""
          data-phase={phase}
          data-dir={direction}
          className="t-route-bar"
        />
      )}

      {/* Editorial Veil curtain overlay (only mounted while veil transition is active) */}
      {style === "veil" && isTransitioning && (
        <div
          aria-hidden="true"
          data-glass-skip=""
          data-style={style}
          data-phase={phase}
          data-dir={direction}
          className="t-route-veil"
        />
      )}

      {children}
    </RouteTransitionContext.Provider>
  );
}

export function PageSlideTransition({ children }: { children: ReactNode }) {
  const { phase, direction, style } = useRouteTransition();

  return (
    <div
      data-phase={phase}
      data-dir={direction}
      data-style={style}
      className="t-page-stage"
    >
      {children}
    </div>
  );
}

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    href: string;
  };

export function TransitionLink({
  href,
  onClick,
  children,
  ...rest
}: TransitionLinkProps) {
  const { navigate } = useRouteTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
