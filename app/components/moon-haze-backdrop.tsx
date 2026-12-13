"use client";

/**
 * MoonHazeBackdrop — Moody dark-first atmospheric canvas derived from
 * `--gradient-moon-haze` (03/20: #3A404E → #A19E99 → #E2D8C7 → #747883 → #222836)
 * layered with a 5% lightness analog film-grain overlay.
 *
 * Performance notes:
 * - Uses `position: absolute` inside the scrolling shell (NOT `position: fixed`)
 *   so Liquid Glass WebGL2 cards ride along with the page during scroll without
 *   triggering per-frame DOM re-snapshots (`GlassLayer` `carried` fast path).
 * - Replaces live full-screen SVG `<feTurbulence>` and `blur-[110px]` filters
 *   with pure CSS radial gradients and a tiny repeating data-URI noise tile so
 *   mobile GPUs stay locked at 60-120fps with zero tile repaint artifacts.
 */

const FILM_GRAIN_TILE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='128' height='128' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function MoonHazeBackdrop() {
  return (
    <>
      {/* Atmospheric Moon Haze gradient & radial blooms (rides with page so GlassCard stays cached during scroll) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
        style={{
          backgroundColor: "#222836",
          backgroundImage: [
            /* Soft upper-middle lunar mist glow (replaces expensive blur-[110px] filter) */
            "radial-gradient(62rem 24rem at 50% 4rem, rgba(226, 216, 199, 0.16) 0%, rgba(161, 158, 153, 0.1) 42%, rgba(34, 40, 54, 0) 75%)",
            /* Primary Moon Haze parchment bloom behind hero / upper-right focal zone */
            "radial-gradient(48rem 34rem at 78% 12rem, rgba(226, 216, 199, 0.34) 0%, rgba(161, 158, 153, 0.18) 40%, rgba(34, 40, 54, 0) 76%)",
            /* Secondary warm stone horizon glow on mid-left */
            "radial-gradient(46rem 36rem at 12% 52%, rgba(226, 216, 199, 0.2) 0%, rgba(161, 158, 153, 0.14) 42%, rgba(34, 40, 54, 0) 78%)",
            /* Lower cool mist slate pool */
            "radial-gradient(54rem 38rem at 64% 88%, rgba(116, 120, 131, 0.3) 0%, rgba(58, 64, 78, 0.18) 52%, rgba(34, 40, 54, 0) 85%)",
            /* Deep slate-to-midnight vertical atmospheric wash */
            "linear-gradient(180deg, #3A404E 0%, #323847 22%, #282F3E 52%, #313849 78%, #222836 100%)",
          ].join(", "),
        }}
      >
        {/* Delicate architectural hairlines (gives WebGL2 refraction subtle crisp geometry to bend) */}
        <div
          className="absolute inset-x-0 top-0 h-[56rem] opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E2D8C7 1px, transparent 1px), linear-gradient(to bottom, #E2D8C7 1px, transparent 1px)",
            backgroundSize: "96px 96px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 25%, #000 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 25%, #000 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Lightweight static repeating 128px noise tile — 5% Moon Haze film grain with zero per-frame SVG filter cost */}
      <div
        aria-hidden="true"
        data-glass-skip=""
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045]"
        style={{
          backgroundImage: FILM_GRAIN_TILE,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />
    </>
  );
}
