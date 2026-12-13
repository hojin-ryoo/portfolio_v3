"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { PROFILE } from "@/lib/profile";
import { Tooltip } from "./motion/primitives";
import { useRouteTransition } from "./motion/page-transition";

const MOON_SWATCHES = [
  { stop: "0%", hex: "#3A404E", name: "Deep Slate" },
  { stop: "25%", hex: "#A19E99", name: "Warm Stone" },
  { stop: "50%", hex: "#E2D8C7", name: "Moon Haze" },
  { stop: "75%", hex: "#747883", name: "Cool Mist" },
  { stop: "100%", hex: "#222836", name: "Midnight Ink" },
];

const FOOTER_LINKS = [
  { href: "/", label: "Hub" },
  { href: "/press", label: "Press Kit" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "Dossier" },
  { href: "/contact", label: "Contact" },
  { href: "/transitions", label: "Motion Lab", accent: true },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { navigate } = useRouteTransition();

  const handleNav = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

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
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNav(item.href)}
                className={
                  item.accent
                    ? "text-[#E2D8C7] transition-colors hover:text-white"
                    : "text-[#C2BEB6] transition-colors hover:text-[#E2D8C7]"
                }
              >
                {item.label}
              </Link>
            ))}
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
            <span className="text-[#E2D8C7]/60">·</span>
            <span>transitions.dev</span>
          </div>
          <div className="flex items-center gap-1.5" aria-label="Moon Haze color stops">
            {MOON_SWATCHES.map((swatch) => (
              <Tooltip
                key={swatch.hex}
                content={`${swatch.stop} · ${swatch.name} (${swatch.hex})`}
                placement="top"
              >
                <span
                  tabIndex={0}
                  className="block h-3 w-7 cursor-default rounded-full border border-white/15 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E2D8C7]"
                  style={{ backgroundColor: swatch.hex }}
                />
              </Tooltip>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
