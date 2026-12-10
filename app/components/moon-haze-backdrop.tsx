"use client";

/**
 * MoonHazeBackdrop — Moody dark-first atmospheric canvas derived from
 * `--gradient-moon-haze` (03/20: #3A404E → #A19E99 → #E2D8C7 → #747883 → #222836)
 * layered with a 5% lightness analog film-grain overlay.
 *
 * The luminous parchment blooms and subtle architectural hairlines sit beneath
 * the Liquid Glass WebGL2 lenses so glass rims visibly refract light and depth.
 */
export default function MoonHazeBackdrop() {
  return (
    <>
      {/* Atmospheric Moon Haze gradient & radial blooms (sampled by Liquid Glass WebGL2 lenses) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
        style={{
          backgroundColor: "#222836",
          backgroundImage: [
            /* Primary Moon Haze parchment bloom behind hero / upper-right focal zone */
            "radial-gradient(64% 50% at 78% 16%, rgba(226, 216, 199, 0.44) 0%, rgba(161, 158, 153, 0.22) 40%, rgba(34, 40, 54, 0) 76%)",
            /* Secondary warm stone horizon glow on mid-left */
            "radial-gradient(56% 46% at 12% 52%, rgba(226, 216, 199, 0.24) 0%, rgba(161, 158, 153, 0.18) 42%, rgba(34, 40, 54, 0) 78%)",
            /* Lower cool mist slate pool */
            "radial-gradient(68% 52% at 64% 88%, rgba(116, 120, 131, 0.34) 0%, rgba(58, 64, 78, 0.2) 52%, rgba(34, 40, 54, 0) 85%)",
            /* Deep slate-to-midnight vertical atmospheric wash */
            "linear-gradient(180deg, #3A404E 0%, #323847 22%, #282F3E 52%, #313849 78%, #222836 100%)",
          ].join(", "),
        }}
      >
        {/* Subtle warm lunar mist band across the upper-middle horizon */}
        <div
          className="absolute -top-24 left-1/2 h-[34rem] w-[72rem] -translate-x-1/2 rounded-full blur-[110px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(58,64,78,0.22) 0%, rgba(161,158,153,0.22) 32%, rgba(226,216,199,0.28) 54%, rgba(116,120,131,0.18) 82%, rgba(34,40,54,0) 100%)",
          }}
        />

        {/* Delicate architectural hairlines (gives WebGL2 refraction subtle crisp geometry to bend) */}
        <div
          className="absolute inset-0 opacity-[0.045]"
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

      {/* Analog Film Grain overlay — 5% lightness per Moon Haze (03/20) spec */}
      <div
        aria-hidden="true"
        data-glass-skip=""
        className="pointer-events-none fixed inset-0 z-[60] opacity-[0.055] mix-blend-soft-light"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="moon-haze-film-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#moon-haze-film-grain)"
          />
        </svg>
      </div>
    </>
  );
}
