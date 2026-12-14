"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { PROFILE } from "@/lib/profile";
import { IconSwap, NotificationBadge, Tooltip } from "./primitives";
import { useToast } from "./toast-provider";
import { useRouteTransition } from "./page-transition";

export function QuickActionsDock() {
  const pathname = usePathname();
  const { navigate } = useRouteTransition();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [badgeReady, setBadgeReady] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { showToast } = useToast();

  // Pop the notification badge in shortly after mount so visitors see the diagonal spring pop
  useEffect(() => {
    const timer = window.setTimeout(() => setBadgeReady(true), 650);
    return () => window.clearTimeout(timer);
  }, []);

  // Close panel on outside click or Escape
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleCopyBio = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(PROFILE.bios.short);
    }
    setCopied(true);
    showToast({
      title: "Short bio copied",
      description: "Ready to paste into recruiter or speaker briefs",
    });
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleResumeDownload = () => {
    showToast({
      title: "Downloading Resume PDF",
      description: "Hojin-Ryoo-Resume.pdf",
    });
    setOpen(false);
  };

  const handleDockNav = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setOpen(false);
    navigate(href);
  };

  return (
    <div
      ref={containerRef}
      data-glass-skip=""
      className="t-quick-dock fixed right-5 bottom-5 z-[65] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      {/* Stream 02: panel-reveal Quick Actions Menu */}
      <div
        role="menu"
        aria-label="Quick actions"
        data-open={open ? "true" : "false"}
        aria-hidden={!open}
        className="t-panel-slide w-64 rounded-3xl border border-[#E2D8C7]/24 bg-[#181D28]/95 p-3 shadow-[0_24px_60px_rgba(8,10,16,0.78)] backdrop-blur-2xl"
      >
        <div className="mb-2 flex items-center justify-between border-b border-[#E2D8C7]/12 px-2 pb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A19E99]">
            Quick Actions
          </span>
          <span className="font-mono text-[10px] text-[#E2D8C7]/80">
            6 Streams
          </span>
        </div>

        <div className="flex flex-col gap-1 text-xs">
          <a
            href={PROFILE.links.booking}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-2xl bg-[#E2D8C7] px-3 py-2.5 font-semibold text-[#222836] transition-colors hover:bg-[#F4F0E8]"
          >
            <span>Book a 15-min call</span>
            <span className="font-mono text-[11px]">↗</span>
          </a>

          <Link
            href="/transitions"
            onClick={handleDockNav("/transitions")}
            className={`flex items-center justify-between rounded-2xl px-3 py-2.5 transition-colors ${
              pathname === "/transitions"
                ? "border border-[#E2D8C7]/25 bg-[#E2D8C7]/14 text-[#F4F0E8]"
                : "text-[#E2D8C7] hover:bg-white/6 hover:text-white"
            }`}
          >
            <span className="font-medium">Transitions Workshop</span>
            <span className="rounded-full border border-[#E2D8C7]/25 bg-[#E2D8C7]/12 px-2 py-0.5 font-mono text-[10px] text-[#E2D8C7]">
              Lab
            </span>
          </Link>

          <Link
            href="/press"
            onClick={handleDockNav("/press")}
            className="flex items-center justify-between rounded-2xl px-3 py-2.5 text-[#D2CEC6] transition-colors hover:bg-white/6 hover:text-[#F4F0E8]"
          >
            <span>Open Press Kit</span>
            <span className="font-mono text-[11px] text-[#A19E99]">/press</span>
          </Link>

          <button
            type="button"
            onClick={handleCopyBio}
            className="flex items-center justify-between rounded-2xl px-3 py-2.5 text-left text-[#D2CEC6] transition-colors hover:bg-white/6 hover:text-[#F4F0E8]"
          >
            <span>{copied ? "Bio Copied" : "Copy Short Bio"}</span>
            <IconSwap
              state={copied ? "b" : "a"}
              className="size-3.5 text-[#E2D8C7]"
              iconA={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
              }
              iconB={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="size-3.5">
                  <path d="M5 12.5L9.8 17.3L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            />
          </button>

          <a
            href={PROFILE.assets.resumePdf}
            download="Hojin-Ryoo-Resume.pdf"
            onClick={handleResumeDownload}
            className="flex items-center justify-between rounded-2xl px-3 py-2.5 text-[#D2CEC6] transition-colors hover:bg-white/6 hover:text-[#F4F0E8]"
          >
            <span>Download Resume PDF</span>
            <span className="font-mono text-[11px] text-[#A19E99]">PDF ↓</span>
          </a>
        </div>
      </div>

      {/* Stream 02: plus-menu-morph trigger + Stream 04: notification-badge */}
      <Tooltip
        content={open ? "Close quick actions" : "Quick actions & motion lab"}
        placement="top-end"
      >
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close quick actions" : "Open quick actions"}
          className="relative inline-flex size-12 items-center justify-center rounded-full border border-[#E2D8C7]/30 bg-[#1B202C]/88 text-[#E2D8C7] shadow-[0_14px_36px_rgba(8,10,16,0.65)] backdrop-blur-xl transition-colors hover:border-[#E2D8C7]/55 hover:bg-[#2A3142] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2D8C7]/60"
        >
          <span
            className="t-morph"
            data-open={open ? "true" : "false"}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              className="size-5"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </span>

          <NotificationBadge
            open={badgeReady && !open && pathname !== "/transitions"}
            label="6"
          />
        </button>
      </Tooltip>
    </div>
  );
}
