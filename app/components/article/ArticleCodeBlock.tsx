"use client";

import { isValidElement, useMemo, type ReactNode } from "react";
import CopySwapButton from "./CopySwapButton";

export interface ArticleCodeBlockProps {
  language: string | null;
  children: ReactNode;
}

function extractRawCode(node: ReactNode): string {
  if (typeof node === "string") {
    return node;
  }
  if (typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractRawCode).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractRawCode(node.props.children);
  }
  return "";
}

export default function ArticleCodeBlock({
  language,
  children,
}: ArticleCodeBlockProps) {
  const normalizedLang = language ? language.trim().toLowerCase() : null;
  const isPrompt = normalizedLang === "prompt";
  const displayLang = normalizedLang ? normalizedLang.toUpperCase() : "TEXT";

  const rawText = useMemo(
    () => extractRawCode(children).replace(/\n$/, ""),
    [children]
  );

  return (
    <div
      className={`my-6 overflow-hidden rounded-2xl border bg-[#181D28]/95 shadow-[0_18px_44px_-24px_rgba(8,10,16,0.85)] ${
        isPrompt
          ? "border-[#E2D8C7]/30 shadow-[inset_0_1px_0_rgba(226,216,199,0.14),0_18px_44px_-24px_rgba(8,10,16,0.85)]"
          : "border-[#E2D8C7]/14"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] ${
          isPrompt
            ? "border-[#E2D8C7]/20 bg-[#E2D8C7]/[0.07]"
            : "border-[#E2D8C7]/12 bg-[#222836]/75"
        }`}
      >
        <div className="flex items-center gap-2">
          {isPrompt ? (
            <>
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#E2D8C7]"
              />
              <span className="font-medium text-[#E2D8C7]">PROMPT</span>
            </>
          ) : (
            <>
              <span className="text-[#8F94A0]">CODE</span>
              <span className="text-[#E2D8C7]">{displayLang}</span>
            </>
          )}
        </div>

        <CopySwapButton
          text={rawText}
          idleLabel="COPY"
          copiedLabel="COPIED"
          ariaLabel={isPrompt ? "Copy prompt" : `Copy ${displayLang} code`}
          className="rounded-md border border-[#E2D8C7]/15 bg-[#222836]/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#C2BEB6] transition-colors hover:border-[#E2D8C7]/35 hover:text-[#F4F0E8]"
        />
      </div>

      <pre
        className={`article-code-pre m-0 border-0 bg-transparent p-4 sm:p-5 font-mono text-[13px] leading-relaxed ${
          isPrompt
            ? "whitespace-pre-wrap break-words text-[#E2D8C7]/95"
            : "overflow-x-auto text-[#F4F0E8]"
        }`}
      >
        {children}
      </pre>
    </div>
  );
}
