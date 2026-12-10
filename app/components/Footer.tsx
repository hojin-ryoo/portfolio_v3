import Link from "next/link";
import { PROFILE } from "@/lib/profile";

const MOON_SWATCHES = [
  { stop: "0%", hex: "#3A404E" },
  { stop: "25%", hex: "#A19E99" },
  { stop: "50%", hex: "#E2D8C7" },
  { stop: "75%", hex: "#747883" },
  { stop: "100%", hex: "#222836" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-24 border-t border-[#E2D8C7]/12 bg-[#1B202C]/70 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="font-[family-name:var(--font-outfit)] text-base font-semibold text-[#F4F0E8]">
                {PROFILE.name}
              </span>
              <span className="font-mono text-xs text-[#A19E99]">
                {PROFILE.titleLine}
              </span>
            </div>
            <p className="text-xs text-[#8F94A0]">
              © {currentYear} {PROFILE.name}. Personal Hub &amp; Press Kit.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link
              href="/"
              className="text-[#C2BEB6] transition-colors hover:text-[#E2D8C7]"
            >
              Hub
            </Link>
            <Link
              href="/press"
              className="text-[#C2BEB6] transition-colors hover:text-[#E2D8C7]"
            >
              Press Kit
            </Link>
            <Link
              href="/projects"
              className="text-[#C2BEB6] transition-colors hover:text-[#E2D8C7]"
            >
              Projects
            </Link>
            <Link
              href="/blog"
              className="text-[#C2BEB6] transition-colors hover:text-[#E2D8C7]"
            >
              Writing
            </Link>
            <Link
              href="/about"
              className="text-[#C2BEB6] transition-colors hover:text-[#E2D8C7]"
            >
              Dossier
            </Link>
            <Link
              href="/contact"
              className="text-[#C2BEB6] transition-colors hover:text-[#E2D8C7]"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Moon Haze 03/20 subtle palette signature */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2D8C7]/10 pt-6">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#8F94A0]">
            <span>03/20</span>
            <span className="text-[#E2D8C7]/60">·</span>
            <span>Moon Haze</span>
            <span className="text-[#E2D8C7]/60">·</span>
            <span>5% Film Grain</span>
          </div>
          <div className="flex items-center gap-1.5" aria-label="Moon Haze color stops">
            {MOON_SWATCHES.map((swatch) => (
              <span
                key={swatch.hex}
                title={`${swatch.stop} ${swatch.hex}`}
                className="h-3 w-7 rounded-full border border-white/15"
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
