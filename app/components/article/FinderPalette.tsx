"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import type { FinderCategory, FinderEntry } from "@/lib/article";
import { useRouteTransition } from "@/app/components/motion/page-transition";

const CATEGORIES: readonly FinderCategory[] = [
  "ALL",
  "PAGES",
  "WRITING",
  "PROJECTS",
];

export interface FinderPaletteProps {
  entries: FinderEntry[];
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName;
  if (tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT") {
    return true;
  }
  return target.isContentEditable;
}

function filterAndRankEntries(
  entries: readonly FinderEntry[],
  category: FinderCategory,
  rawQuery: string
): FinderEntry[] {
  const scoped =
    category === "ALL"
      ? entries
      : entries.filter((entry) => entry.category === category);

  const normalizedQuery = rawQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return [...scoped];
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const scored: { entry: FinderEntry; score: number }[] = [];

  for (const entry of scoped) {
    const titleLower = entry.title.toLowerCase();
    const haystack = `${titleLower} ${entry.keywords} ${entry.badge.toLowerCase()}`;
    const matchesAll = tokens.every((token) => haystack.includes(token));
    if (!matchesAll) {
      continue;
    }

    let score = 0;
    if (titleLower.startsWith(normalizedQuery)) {
      score += 3;
    } else if (titleLower.includes(normalizedQuery)) {
      score += 2;
    } else if (tokens.every((token) => titleLower.includes(token))) {
      score += 1;
    }

    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.entry);
}

export default function FinderPalette({ entries }: FinderPaletteProps) {
  const { navigate } = useRouteTransition();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FinderCategory>("ALL");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveCategory("ALL");
    setSelectedIndex(0);
    setIsOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setIsOpen(false);
  }, []);

  const filteredEntries = useMemo(
    () => filterAndRankEntries(entries, activeCategory, query),
    [entries, activeCategory, query]
  );

  const clampedIndex =
    filteredEntries.length > 0
      ? Math.min(selectedIndex, filteredEntries.length - 1)
      : -1;

  const selectEntry = useCallback(
    (entry: FinderEntry) => {
      setIsOpen(false);
      navigate(entry.href);
    },
    [navigate]
  );

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => {
          if (prev) {
            return false;
          }
          setQuery("");
          setActiveCategory("ALL");
          setSelectedIndex(0);
          return true;
        });
        return;
      }

      if (
        !isOpen &&
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        openPalette();
        return;
      }

      if (isOpen && event.key === "Escape") {
        event.preventDefault();
        closePalette();
      }
    };

    const handleCustomOpen = () => {
      openPalette();
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("open-finder-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("open-finder-palette", handleCustomOpen);
    };
  }, [isOpen, openPalette, closePalette]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || clampedIndex < 0) {
      return;
    }
    const activeItem = listRef.current?.children.item(clampedIndex);
    if (activeItem instanceof HTMLElement) {
      activeItem.scrollIntoView({ block: "nearest" });
    }
  }, [isOpen, clampedIndex]);

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredEntries.length === 0) return;
      setSelectedIndex((prev) => (prev + 1) % filteredEntries.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredEntries.length === 0) return;
      setSelectedIndex(
        (prev) => (prev - 1 + filteredEntries.length) % filteredEntries.length
      );
      return;
    }

    if (event.key === "Enter") {
      const target = clampedIndex >= 0 ? filteredEntries[clampedIndex] : undefined;
      if (target) {
        event.preventDefault();
        selectEntry(target);
      }
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      data-glass-skip=""
      role="dialog"
      aria-modal="true"
      aria-label="Finder navigation palette"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePalette();
        }
      }}
      className="fixed inset-0 z-[90] flex items-start justify-center bg-[#0D1017]/75 px-4 pt-[10vh] pb-8 backdrop-blur-md"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E2D8C7]/24 bg-[#181D28]/95 shadow-[0_32px_90px_-16px_rgba(4,6,12,0.9),inset_0_1px_0_rgba(226,216,199,0.14)]">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#E2D8C7]/12 bg-[#222836]/75 px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2D8C7]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#E2D8C7]"
            />
            <span>FINDER</span>
          </div>

          <button
            type="button"
            onClick={closePalette}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E2D8C7]/15 bg-[#181D28]/70 px-2.5 py-1 text-xs text-[#C2BEB6] transition-colors hover:border-[#E2D8C7]/35 hover:text-[#F4F0E8] cursor-pointer"
          >
            <span>Close</span>
            <kbd className="font-mono text-[10px] text-[#A19E99]">Esc</kbd>
          </button>
        </div>

        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-[#E2D8C7]/12 px-4 py-3.5 text-sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-4 shrink-0 text-[#E2D8C7]/75"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search posts, projects, and pages"
            aria-label="Search posts, projects, and pages"
            autoComplete="off"
            spellCheck={false}
            className="w-full min-w-0 bg-transparent text-sm text-[#F4F0E8] placeholder:text-[#8F94A0] focus:outline-none"
          />
        </div>

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-1.5 border-b border-[#E2D8C7]/10 bg-[#1B202C]/70 px-4 py-2.5 text-xs"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            const label =
              category === "ALL"
                ? "All"
                : category === "PAGES"
                  ? "Pages"
                  : category === "WRITING"
                    ? "Writing"
                    : "Projects";
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(0);
                  inputRef.current?.focus();
                }}
                className={`rounded-full border px-3 py-1 font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[#E2D8C7]/35 bg-[#E2D8C7]/16 text-[#F4F0E8]"
                    : "border-transparent text-[#A19E99] hover:border-[#E2D8C7]/14 hover:text-[#E2D8C7]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Scrollable numbered results */}
        <div className="max-h-[min(52vh,420px)] overflow-y-auto p-2">
          {filteredEntries.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#A19E99]">
              <p>No matches for &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("ALL");
                  setSelectedIndex(0);
                  inputRef.current?.focus();
                }}
                className="mt-3 rounded-full border border-[#E2D8C7]/20 px-3.5 py-1.5 text-xs font-medium text-[#E2D8C7] transition-colors hover:border-[#E2D8C7]/45 hover:text-white cursor-pointer"
              >
                Clear search
              </button>
            </div>
          ) : (
            <ul ref={listRef} role="listbox" aria-label="Search results" className="space-y-1">
              {filteredEntries.map((entry, index) => {
                const isActive = index === clampedIndex;
                const ordinal = String(index + 1).padStart(2, "0");

                return (
                  <li
                    key={entry.id}
                    role="option"
                    aria-selected={isActive}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={() => selectEntry(entry)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#3A404E]/65 text-[#F4F0E8] ring-1 ring-[#E2D8C7]/25"
                          : "text-[#C2BEB6] hover:bg-[#222836]/75 hover:text-[#F4F0E8]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={`shrink-0 font-mono text-[11px] tabular-nums ${
                            isActive ? "text-[#E2D8C7]" : "text-[#747883]"
                          }`}
                        >
                          {ordinal}
                        </span>
                        <span className="truncate text-sm font-medium">
                          {entry.title}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2.5 font-mono text-[10px]">
                        {entry.readingTimeMinutes !== undefined && (
                          <span className="hidden tabular-nums text-[#8F94A0] sm:inline">
                            {entry.readingTimeMinutes} min
                          </span>
                        )}
                        <span
                          className={`rounded border px-2 py-0.5 uppercase tracking-[0.14em] ${
                            isActive
                              ? "border-[#E2D8C7]/35 bg-[#E2D8C7]/12 text-[#E2D8C7]"
                              : "border-[#E2D8C7]/14 bg-[#222836]/70 text-[#8F94A0]"
                          }`}
                        >
                          {entry.badge}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-[#E2D8C7]/12 bg-[#222836]/65 px-4 py-2.5 text-xs text-[#8F94A0]">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>
              <kbd className="font-mono text-[11px] text-[#C2BEB6]">↑↓</kbd> navigate
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <kbd className="font-mono text-[11px] text-[#C2BEB6]">↵</kbd> open
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <kbd className="font-mono text-[11px] text-[#C2BEB6]">⌘K</kbd> toggles
            </span>
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[#A19E99]">
            {filteredEntries.length}{" "}
            {filteredEntries.length === 1 ? "item" : "items"}
          </span>
        </div>
      </div>
    </div>
  );
}
