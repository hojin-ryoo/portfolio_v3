"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import {
  GlassTabs,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@/components/liquid-glass";
import { PROFILE } from "@/lib/profile";
import { Tooltip } from "./motion/primitives";
import { useRouteTransition } from "./motion/page-transition";
import HalftoneMoonIcon from "./HalftoneMoonIcon";

type NavRoute = "/" | "/about" | "/projects" | "/blog" | "/contact";

const NAV_OPTIONS: { value: NavRoute; label: string }[] = [
  { value: "/", label: "Hub" },
  { value: "/about", label: "About" },
  { value: "/projects", label: "Projects" },
  { value: "/blog", label: "Writing" },
  { value: "/contact", label: "Contact" },
];

function resolveActiveRoute(pathname: string): NavRoute {
  if (pathname === "/") return "/";
  if (pathname.startsWith("/about")) return "/about";
  if (pathname.startsWith("/projects")) return "/projects";
  if (pathname.startsWith("/blog")) return "/blog";
  if (pathname.startsWith("/contact")) return "/contact";
  return "/";
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-3.5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-3.5"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const { navigate, pendingPath } = useRouteTransition();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const effectivePath = pendingPath ?? pathname;
  const activeRoute = resolveActiveRoute(effectivePath);
  const isWorkshopActive = effectivePath.startsWith("/transitions");

  const handleLinkClick = (href: string, closeDrawer = false) => (
    e: MouseEvent<HTMLAnchorElement>
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (closeDrawer) setIsMenuOpen(false);
    navigate(href);
  };

  const openFinder = () => {
    setIsMenuOpen(false);
    window.dispatchEvent(new CustomEvent("open-finder-palette"));
  };

  return (
    <header
      data-glass-skip=""
      className="t-site-header sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        {/* Procedural Halftone Moon Brand Mark */}
        <Tooltip content={`${PROFILE.name} · Home`} placement="bottom-start">
          <Link
            href="/"
            onClick={handleLinkClick("/")}
            aria-label={`${PROFILE.name} — Home`}
            className="group inline-flex size-11 items-center justify-center rounded-full border border-[#E2D8C7]/35 bg-[#0E131D]/95 shadow-[0_12px_36px_rgba(6,8,14,0.68),0_0_20px_rgba(226,216,199,0.1),inset_0_1px_0_rgba(247,243,236,0.18)] backdrop-blur-xl transition-all duration-200 hover:border-[#E2D8C7]/70 hover:shadow-[0_0_28px_rgba(226,216,199,0.24),0_12px_36px_rgba(6,8,14,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2D8C7]/75"
          >
            <HalftoneMoonIcon size={38} />
          </Link>
        </Tooltip>

        {/* Center Desktop Navigation — Liquid Glass Traveling Lens Tabs */}
        <nav aria-label="Primary" className="hidden md:block">
          <GlassTabs<NavRoute>
            aria-label="Primary navigation"
            value={isWorkshopActive ? null : activeRoute}
            onValueChange={(route) => navigate(route)}
            options={NAV_OPTIONS}
            size="md"
            highlightClassName="bg-[#E2D8C7]/18 border border-[#E2D8C7]/25"
            className="border border-[#E2D8C7]/16 bg-[#222836]/65 backdrop-blur-xl shadow-[0_12px_36px_rgba(10,13,20,0.45)]"
          />
        </nav>

        {/* Right External Channels — Finder Trigger + Liquid Glass Unified Button Group */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={openFinder}
            aria-label="Open Finder search (Command K)"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2D8C7]/16 bg-[#222836]/65 px-3 py-2 font-mono text-[11px] text-[#C2BEB6] shadow-[0_12px_36px_rgba(10,13,20,0.45)] backdrop-blur-xl transition-colors hover:border-[#E2D8C7]/35 hover:text-[#F4F0E8] cursor-pointer"
          >
            <SearchIcon />
            <kbd className="text-[10px] tracking-wider text-[#E2D8C7]">⌘K</kbd>
          </button>

          <GlassButtonGroup
            aria-label="Social channels"
            material="clear"
            size="sm"
            tint={0.45}
            className="border border-[#E2D8C7]/16 bg-[#222836]/65 text-[#F4F0E8]"
          >
            <GlassButtonGroupItem asChild>
              <Tooltip content="GitHub · hojin-ryoo" placement="bottom">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center text-[#E2D8C7]/85 hover:text-white"
                >
                  <GitHubIcon />
                </a>
              </Tooltip>
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem asChild>
              <Tooltip content="LinkedIn · hojinryoo" placement="bottom">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center text-[#E2D8C7]/85 hover:text-white"
                >
                  <LinkedInIcon />
                </a>
              </Tooltip>
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem asChild>
              <Tooltip content="X · @hojinryoo" placement="bottom">
                <a
                  href={PROFILE.links.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="inline-flex items-center justify-center text-[#E2D8C7]/85 hover:text-white"
                >
                  <XIcon />
                </a>
              </Tooltip>
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </div>

        {/* Mobile Finder + Menu Trigger (Stream 02: plus-menu-morph) */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openFinder}
            aria-label="Open Finder search"
            className="inline-flex items-center justify-center rounded-full border border-[#E2D8C7]/20 bg-[#1B202C]/85 px-3 py-2 font-mono text-xs text-[#E2D8C7] shadow-[0_10px_28px_rgba(8,10,16,0.45)] backdrop-blur-xl transition-colors hover:border-[#E2D8C7]/45 hover:text-white cursor-pointer"
          >
            <SearchIcon />
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className="inline-flex items-center gap-2 rounded-full border border-[#E2D8C7]/25 bg-[#1B202C]/85 px-3.5 py-2 text-xs font-medium text-[#F4F0E8] shadow-[0_10px_28px_rgba(8,10,16,0.45)] backdrop-blur-xl transition-colors hover:border-[#E2D8C7]/45 hover:text-white"
          >
            <span
              className="t-morph text-[#E2D8C7]"
              data-open={isMenuOpen ? "true" : "false"}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                className="size-3.5"
              >
                <line x1="8" y1="3" x2="8" y2="13" />
                <line x1="3" y1="8" x2="13" y2="8" />
              </svg>
            </span>
            <span>{isMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Stream 02: panel-reveal) */}
      <div
        className={`mx-auto max-w-6xl md:hidden ${
          isMenuOpen ? "mt-3" : "pointer-events-none h-0 overflow-hidden"
        }`}
      >
        <div
          data-open={isMenuOpen ? "true" : "false"}
          aria-hidden={!isMenuOpen}
          className="t-panel-slide moon-surface rounded-3xl p-4"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_OPTIONS.map((item) => {
              const isActive = activeRoute === item.value && !isWorkshopActive;
              return (
                <Link
                  key={item.value}
                  href={item.value}
                  onClick={handleLinkClick(item.value, true)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#E2D8C7]/15 text-[#F4F0E8] border border-[#E2D8C7]/25"
                      : "text-[#C2BEB6] hover:bg-white/5 hover:text-[#F4F0E8]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="size-1.5 rounded-full bg-[#E2D8C7]" />
                  )}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 space-y-3 border-t border-[#E2D8C7]/12 pt-4">
            <a
              href={PROFILE.links.booking}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between rounded-2xl bg-[#E2D8C7] px-4 py-2.5 font-[family-name:var(--font-outfit)] text-sm font-semibold text-[#222836] transition-colors hover:bg-[#F4F0E8]"
            >
              <span>Book a 15-min call</span>
              <span aria-hidden="true" className="font-mono text-xs">
                Calendar ↗
              </span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/15 px-3 py-1.5 text-xs text-[#E2D8C7]"
              >
                <GitHubIcon /> GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/15 px-3 py-1.5 text-xs text-[#E2D8C7]"
              >
                <LinkedInIcon /> LinkedIn
              </a>
              <a
                href={PROFILE.links.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/15 px-3 py-1.5 text-xs text-[#E2D8C7]"
              >
                <XIcon /> X
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
