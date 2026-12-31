"use client";

import { useCallback, useEffect, useMemo, useState, type MouseEvent } from "react";
import type { ArticleSectionNode } from "@/lib/article";
import CopySwapButton from "./CopySwapButton";

const SITE_ORIGIN = "https://hojin-ryoo.dev";
const PROGRESS_BLOCKS = 28;
const HEADING_OFFSET_PX = 148;
const HERO_THRESHOLD_PX = 96;

interface ArticleScrollState {
  progress: number;
  showRailTitle: boolean;
  activeSectionId: string | null;
  activeSubheadingId: string | null;
}

interface HeadingLookupItem {
  id: string;
  sectionId: string;
  subId: string | null;
}

export interface ArticleRailProps {
  title: string;
  category: string;
  canonicalPath: string;
  markdownUrl: string;
  rawMarkdown: string;
  readingTimeMinutes: number;
  sections: ArticleSectionNode[];
}

export interface ArticleShareProps {
  title: string;
  canonicalPath: string;
  markdownUrl: string;
  rawMarkdown: string;
}

function buildShareUrls(title: string, canonicalPath: string) {
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(title);
  const mailBody = encodeURIComponent(`${title}\n\n${canonicalUrl}`);

  return {
    canonicalUrl,
    xUrl: `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    linkedInUrl: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    emailUrl: `mailto:?subject=${encodedTitle}&body=${mailBody}`,
  };
}

function scrollToHeading(id: string) {
  const target = document.getElementById(id);
  if (!target) {
    return;
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

export function FinderHintButton() {
  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("open-finder-palette"));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-full border border-[#E2D8C7]/15 bg-[#181D28]/70 px-3.5 py-1.5 text-xs text-[#C2BEB6] backdrop-blur-md transition-colors hover:border-[#E2D8C7]/35 hover:text-[#F4F0E8] cursor-pointer"
    >
      <span className="hidden sm:inline">Press</span>
      <kbd className="rounded border border-[#E2D8C7]/20 bg-[#222836] px-1.5 py-0.5 font-mono text-[10px] text-[#E2D8C7]">
        ⌘K
      </kbd>
      <span className="hidden sm:inline">or</span>
      <kbd className="hidden rounded border border-[#E2D8C7]/20 bg-[#222836] px-1.5 py-0.5 font-mono text-[10px] text-[#E2D8C7] sm:inline">
        /
      </kbd>
      <span>to search</span>
    </button>
  );
}

export function ArticleMobileTree({
  sections,
}: {
  sections: ArticleSectionNode[];
}) {
  const [isOpen, setIsOpen] = useState(false);

  if (sections.length === 0) {
    return null;
  }

  const handleJump = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsOpen(false);
    scrollToHeading(id);
  };

  return (
    <div className="mb-8 rounded-2xl border border-[#E2D8C7]/14 bg-[#181D28]/75 lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between px-4 py-3 text-xs text-[#E2D8C7] cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
            TREE
          </span>
          <span className="text-xs text-[#C2BEB6]">
            ({sections.length} {sections.length === 1 ? "section" : "sections"})
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`text-[#A19E99] transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          ▾
        </span>
      </button>

      <div className="article-toc-subs" data-open={isOpen ? "true" : "false"}>
        <div>
          <nav
            aria-label="Article table of contents"
            className="border-t border-[#E2D8C7]/12 px-4 py-3"
          >
            <ul className="space-y-2 text-[13px] leading-snug">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={handleJump(section.id)}
                    className="flex items-start gap-2 text-[#D2CEC6] transition-colors hover:text-[#F4F0E8]"
                  >
                    <span aria-hidden="true" className="font-mono text-xs text-[#747883]">
                      └
                    </span>
                    <span>{section.text}</span>
                  </a>
                  {section.children.length > 0 && (
                    <ul className="mt-1.5 ml-4 space-y-1.5 border-l border-[#E2D8C7]/12 pl-3">
                      {section.children.map((sub) => (
                        <li key={sub.id}>
                          <a
                            href={`#${sub.id}`}
                            onClick={handleJump(sub.id)}
                            className="block text-xs text-[#A19E99] transition-colors hover:text-[#E2D8C7]"
                          >
                            {sub.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export function ArticleMobileShare({
  title,
  canonicalPath,
  markdownUrl,
  rawMarkdown,
}: ArticleShareProps) {
  const { canonicalUrl, xUrl, linkedInUrl, emailUrl } = useMemo(
    () => buildShareUrls(title, canonicalPath),
    [title, canonicalPath]
  );

  return (
    <section
      aria-label="Share article"
      className="mt-12 border-t border-[#E2D8C7]/14 pt-6 lg:hidden"
    >
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
        SHARE
      </p>
      <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-[13px] text-[#C2BEB6]">
        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F0E8]"
        >
          <span aria-hidden="true" className="font-mono text-xs text-[#747883]">
            └
          </span>
          <span>X.com</span>
        </a>
        <a
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F0E8]"
        >
          <span aria-hidden="true" className="font-mono text-xs text-[#747883]">
            └
          </span>
          <span>LinkedIn</span>
        </a>
        <a
          href={emailUrl}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F0E8]"
        >
          <span aria-hidden="true" className="font-mono text-xs text-[#747883]">
            └
          </span>
          <span>Email</span>
        </a>
        <CopySwapButton
          text={canonicalUrl}
          idleLabel="Copy URL"
          copiedLabel="Copied"
          prefix="└"
          className="text-[#C2BEB6] transition-colors hover:text-[#F4F0E8]"
        />
        <CopySwapButton
          text={rawMarkdown}
          href={markdownUrl}
          idleLabel="Copy markdown"
          copiedLabel="Copied"
          prefix="└"
          className="text-[#C2BEB6] transition-colors hover:text-[#F4F0E8]"
        />
      </div>
    </section>
  );
}

export default function ArticleRail({
  title,
  category,
  canonicalPath,
  markdownUrl,
  rawMarkdown,
  readingTimeMinutes,
  sections,
}: ArticleRailProps) {
  const flatHeadings = useMemo<HeadingLookupItem[]>(() => {
    const items: HeadingLookupItem[] = [];
    for (const section of sections) {
      items.push({ id: section.id, sectionId: section.id, subId: null });
      for (const child of section.children) {
        items.push({ id: child.id, sectionId: section.id, subId: child.id });
      }
    }
    return items;
  }, [sections]);

  const [scrollState, setScrollState] = useState<ArticleScrollState>(() => ({
    progress: 0,
    showRailTitle: false,
    activeSectionId: sections[0]?.id ?? null,
    activeSubheadingId: null,
  }));

  useEffect(() => {
    let rafId = 0;

    const computeScrollState = () => {
      rafId = 0;

      const heroEl = document.querySelector<HTMLElement>("[data-article-hero]");
      const bodyEl = document.querySelector<HTMLElement>("[data-article-body]");

      const showRailTitle = heroEl
        ? heroEl.getBoundingClientRect().bottom < HERO_THRESHOLD_PX
        : window.scrollY > 240;

      let progress = 0;
      if (bodyEl) {
        const rect = bodyEl.getBoundingClientRect();
        const bodyTop = rect.top + window.scrollY;
        const bodyHeight = bodyEl.offsetHeight;
        const startY = Math.max(0, bodyTop - 160);
        const endY = Math.max(startY + 1, bodyTop + bodyHeight - window.innerHeight * 0.72);
        const rawProgress = (window.scrollY - startY) / (endY - startY);
        progress = Math.min(1, Math.max(0, rawProgress));
      }

      let activeSectionId: string | null = sections[0]?.id ?? null;
      let activeSubheadingId: string | null = null;

      for (const item of flatHeadings) {
        const el = document.getElementById(item.id);
        if (!el) {
          continue;
        }
        const top = el.getBoundingClientRect().top;
        if (top <= HEADING_OFFSET_PX) {
          activeSectionId = item.sectionId;
          activeSubheadingId = item.subId;
        } else {
          break;
        }
      }

      setScrollState((prev) => {
        const roundedPrev = Math.round(prev.progress * 1000);
        const roundedNext = Math.round(progress * 1000);
        if (
          roundedPrev === roundedNext &&
          prev.showRailTitle === showRailTitle &&
          prev.activeSectionId === activeSectionId &&
          prev.activeSubheadingId === activeSubheadingId
        ) {
          return prev;
        }
        return {
          progress,
          showRailTitle,
          activeSectionId,
          activeSubheadingId,
        };
      });
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeScrollState);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [flatHeadings, sections]);

  const handleHeadingClick = useCallback(
    (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      scrollToHeading(id);
    },
    []
  );

  const handleTitleClick = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const filledBlocks = Math.round(scrollState.progress * PROGRESS_BLOCKS);
  const emptyBlocks = PROGRESS_BLOCKS - filledBlocks;
  const percent = Math.round(scrollState.progress * 100);

  const { canonicalUrl, xUrl, linkedInUrl, emailUrl } = useMemo(
    () => buildShareUrls(title, canonicalPath),
    [title, canonicalPath]
  );

  return (
    <>
      {/* Mobile / tablet top 2px reading progress bar */}
      <div
        aria-hidden="true"
        data-glass-skip=""
        className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] bg-[#E2D8C7]/12 lg:hidden"
      >
        <div
          className="h-full w-full origin-left bg-[#E2D8C7] transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollState.progress})` }}
        />
      </div>

      {/* Desktop sticky left rail */}
      <aside
        aria-label="Article outline and actions"
        className="hidden lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100dvh-7.5rem)] lg:min-h-[calc(100dvh-7.5rem)] lg:flex-col lg:pr-4"
      >
        {/* Dynamic Sticky Title (appears smoothly after scrolling past hero) */}
        <div
          aria-hidden={!scrollState.showRailTitle}
          className={`shrink-0 overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrollState.showRailTitle
              ? "mb-6 max-h-28 translate-y-0 opacity-100"
              : "pointer-events-none mb-0 max-h-0 -translate-y-1 opacity-0"
          }`}
        >
          <button
            type="button"
            tabIndex={scrollState.showRailTitle ? 0 : -1}
            onClick={handleTitleClick}
            className="group block w-full border-b border-[#E2D8C7]/14 pb-4 text-left cursor-pointer"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#8F94A0]">
              {category}
            </span>
            <span className="mt-1 line-clamp-2 font-[family-name:var(--font-outfit)] text-sm font-semibold leading-snug text-[#F4F0E8] transition-colors group-hover:text-[#E2D8C7]">
              {title}
            </span>
          </button>
        </div>

        {/* TREE Interactive Table of Contents */}
        {sections.length > 0 && (
          <nav
            aria-label="Table of contents"
            className="mb-6 min-h-0 shrink overflow-y-auto pr-1"
          >
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
              TREE
            </p>
            <ul className="space-y-1.5 text-[13px] leading-snug">
              {sections.map((section) => {
                const isActiveSection = scrollState.activeSectionId === section.id;
                const hasChildren = section.children.length > 0;

                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={handleHeadingClick(section.id)}
                      aria-expanded={hasChildren ? isActiveSection : undefined}
                      aria-current={
                        isActiveSection && scrollState.activeSubheadingId === null
                          ? "location"
                          : undefined
                      }
                      className={`group flex items-start gap-2 py-0.5 transition-colors ${
                        isActiveSection
                          ? "font-medium text-[#F4F0E8]"
                          : "text-[#B6B2AA] hover:text-[#F4F0E8]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`select-none font-mono text-xs transition-colors ${
                          isActiveSection
                            ? "text-[#E2D8C7]"
                            : "text-[#5E6472] group-hover:text-[#A19E99]"
                        }`}
                      >
                        └
                      </span>
                      <span className="line-clamp-2">{section.text}</span>
                    </a>

                    {hasChildren && (
                      <div
                        className="article-toc-subs"
                        data-open={isActiveSection ? "true" : "false"}
                      >
                        <div>
                          <ul className="mt-1 ml-3.5 space-y-1 border-l border-[#E2D8C7]/14 pl-3 pb-1">
                            {section.children.map((sub) => {
                              const isActiveSub =
                                scrollState.activeSubheadingId === sub.id;

                              return (
                                <li key={sub.id}>
                                  <a
                                    href={`#${sub.id}`}
                                    onClick={handleHeadingClick(sub.id)}
                                    tabIndex={isActiveSection ? 0 : -1}
                                    aria-current={isActiveSub ? "location" : undefined}
                                    className={`block py-0.5 text-xs leading-snug transition-colors ${
                                      isActiveSub
                                        ? "font-medium text-[#E2D8C7]"
                                        : "text-[#8F94A0] hover:text-[#F4F0E8]"
                                    }`}
                                  >
                                    {sub.text}
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {/* 28-Character ASCII Reading Progress Bar + Read Time */}
        <div
          className="shrink-0 border-t border-[#E2D8C7]/12 pt-5 font-mono"
          aria-label={`Reading progress ${percent} percent`}
        >
          <div
            aria-hidden="true"
            className="select-none overflow-hidden whitespace-nowrap text-[11px] leading-none tracking-[-0.04em]"
          >
            <span className="text-[#E2D8C7]">{"▓".repeat(filledBlocks)}</span>
            <span className="text-[#5E6472]">{"░".repeat(emptyBlocks)}</span>
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#8F94A0]">
            <span className="tabular-nums text-[#E2D8C7]">{percent}%</span>
            <span>{readingTimeMinutes} MIN READ</span>
          </div>
        </div>

        {/* Bottom-Anchored SHARE Actions */}
        <div className="mt-auto shrink-0 pt-6">
          <div className="border-t border-[#E2D8C7]/12 pt-5">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A19E99]">
              SHARE
            </p>
            <ul className="space-y-1.5 text-[13px] text-[#B6B2AA]">
              <li>
                <a
                  href={xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-[#F4F0E8]"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#747883] transition-colors group-hover:text-[#E2D8C7]/80"
                  >
                    └
                  </span>
                  <span>X.com</span>
                </a>
              </li>
              <li>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-[#F4F0E8]"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#747883] transition-colors group-hover:text-[#E2D8C7]/80"
                  >
                    └
                  </span>
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={emailUrl}
                  className="group inline-flex items-center gap-2 transition-colors hover:text-[#F4F0E8]"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#747883] transition-colors group-hover:text-[#E2D8C7]/80"
                  >
                    └
                  </span>
                  <span>Email</span>
                </a>
              </li>
              <li>
                <CopySwapButton
                  text={canonicalUrl}
                  idleLabel="Copy URL"
                  copiedLabel="Copied"
                  prefix="└"
                  className="text-[#B6B2AA] transition-colors hover:text-[#F4F0E8]"
                />
              </li>
              <li>
                <CopySwapButton
                  text={rawMarkdown}
                  href={markdownUrl}
                  idleLabel="Copy markdown"
                  copiedLabel="Copied"
                  prefix="└"
                  className="text-[#B6B2AA] transition-colors hover:text-[#F4F0E8]"
                />
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
}
