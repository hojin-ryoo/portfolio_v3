"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";

type CopyState = "idle" | "copied" | "error";

export interface CopySwapButtonProps {
  text: string;
  idleLabel: string;
  copiedLabel?: string;
  errorLabel?: string;
  prefix?: string;
  href?: string;
  ariaLabel?: string;
  className?: string;
  resetDelayMs?: number;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy path.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export default function CopySwapButton({
  text,
  idleLabel,
  copiedLabel = "Copied",
  errorLabel = "Copy failed",
  prefix,
  href,
  ariaLabel,
  className = "",
  resetDelayMs = 1800,
}: CopySwapButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerCopy = useCallback(async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const ok = await copyTextToClipboard(text);
    setState(ok ? "copied" : "error");

    timerRef.current = window.setTimeout(() => {
      setState("idle");
      timerRef.current = null;
    }, resetDelayMs);
  }, [text, resetDelayMs]);

  const handleAnchorClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      event.preventDefault();
      void triggerCopy();
    },
    [triggerCopy]
  );

  const isActive = state !== "idle";
  const activeLabel = state === "error" ? errorLabel : copiedLabel;

  const content = (
    <>
      {prefix && (
        <span
          aria-hidden="true"
          className={`select-none font-mono text-xs transition-colors duration-200 ${
            isActive ? "text-[#E2D8C7]" : "text-[#747883] group-hover:text-[#E2D8C7]/80"
          }`}
        >
          {prefix}
        </span>
      )}
      <span className="relative inline-grid overflow-hidden align-middle">
        <span
          aria-hidden={isActive}
          className={`col-start-1 row-start-1 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isActive ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          {idleLabel}
        </span>
        <span
          aria-live="polite"
          aria-hidden={!isActive}
          className={`col-start-1 row-start-1 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            state === "error" ? "text-[#E39C9C]" : "text-[#E2D8C7]"
          } ${isActive ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
        >
          {activeLabel}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={handleAnchorClick}
        aria-label={ariaLabel ?? idleLabel}
        data-copy-state={state}
        className={`group inline-flex items-center gap-2 cursor-pointer ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void triggerCopy()}
      aria-label={ariaLabel ?? idleLabel}
      data-copy-state={state}
      className={`group inline-flex items-center gap-2 cursor-pointer ${className}`}
    >
      {content}
    </button>
  );
}
