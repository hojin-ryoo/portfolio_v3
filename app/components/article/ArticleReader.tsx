import type { ArticleDocument } from "@/lib/article";
import { TransitionLink } from "@/app/components/motion/page-transition";
import ArticleProse from "./ArticleProse";
import ArticleRail, {
  ArticleMobileShare,
  ArticleMobileTree,
  FinderHintButton,
} from "./ArticleRail";

export interface ArticleReaderProps {
  document: ArticleDocument;
}

function EditorialEmblem({ kind }: { kind: ArticleDocument["kind"] }) {
  switch (kind) {
    case "blog":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-5"
        >
          <path d="M5 7h14" />
          <path d="M5 12h10" />
          <path d="M5 17h12" />
          <circle cx="18.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "project":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-5"
        >
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.25" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.25" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.25" />
          <path d="M13.5 16.75h6.5" />
          <path d="M16.75 13.5v6.5" />
        </svg>
      );
    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
}

function ArticleKindMeta({ document }: { document: ArticleDocument }) {
  switch (document.kind) {
    case "blog":
      if (document.tags.length === 0) {
        return null;
      }
      return (
        <div className="mt-6 flex flex-wrap gap-2">
          {document.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/45 px-3 py-1 font-mono text-[11px] text-[#E2D8C7]"
            >
              {tag}
            </span>
          ))}
        </div>
      );

    case "project":
      return (
        <>
          {document.techStack.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {document.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/45 px-3 py-1 font-mono text-[11px] text-[#E2D8C7]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {(document.githubUrl || document.liveUrl) && (
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium">
              {document.githubUrl && (
                <a
                  href={document.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/25 bg-[#181D28]/75 px-3.5 py-1.5 text-[#E2D8C7] transition-colors hover:border-[#E2D8C7]/50 hover:text-white"
                >
                  <span>GitHub Repository</span>
                  <span aria-hidden="true" className="font-mono text-[11px]">
                    ↗
                  </span>
                </a>
              )}
              {document.liveUrl && (
                <a
                  href={document.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/25 bg-[#E2D8C7]/12 px-3.5 py-1.5 text-[#F4F0E8] transition-colors hover:border-[#E2D8C7]/50 hover:bg-[#E2D8C7]/20"
                >
                  <span>Live Demo</span>
                  <span aria-hidden="true" className="font-mono text-[11px]">
                    ↗
                  </span>
                </a>
              )}
            </div>
          )}
        </>
      );

    default: {
      const _exhaustive: never = document;
      return _exhaustive;
    }
  }
}

export default function ArticleReader({ document }: ArticleReaderProps) {
  return (
    <article className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:px-8">
      {/* Top utility bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <TransitionLink
          href={document.backHref}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/15 bg-[#222836]/65 px-4 py-1.5 font-mono text-xs text-[#E2D8C7] backdrop-blur-md transition-colors hover:border-[#E2D8C7]/35 hover:text-white"
        >
          <span aria-hidden="true">←</span>
          <span>{document.backLabel}</span>
        </TransitionLink>

        <FinderHintButton />
      </div>

      {/* 12-column editorial hero */}
      <header
        data-article-hero=""
        className="grid grid-cols-1 border-b border-[#E2D8C7]/14 pb-10 lg:grid-cols-12 lg:gap-x-10"
      >
        <div className="lg:col-span-8 lg:col-start-5">
          <div className="mb-6 flex size-12 items-center justify-center rounded-xl border border-[#E2D8C7]/30 bg-[#E2D8C7]/12 text-[#E2D8C7] shadow-[inset_0_1px_0_rgba(226,216,199,0.2)]">
            <EditorialEmblem kind={document.kind} />
          </div>

          <h1 className="font-[family-name:var(--font-outfit)] text-3xl font-bold tracking-tight text-[#F4F0E8] sm:text-4xl">
            {document.title}
          </h1>

          {document.description && (
            <p className="mt-4 text-base leading-relaxed text-[#C2BEB6] sm:text-lg">
              {document.description}
            </p>
          )}

          {/* Structured metadata grid */}
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E2D8C7]/12 pt-6 sm:grid-cols-4">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A19E99]">
                AUTHOR
              </dt>
              <dd className="mt-1.5 flex items-baseline gap-1.5 text-sm font-medium text-[#F4F0E8]">
                <span aria-hidden="true" className="font-mono text-xs text-[#E2D8C7]/70">
                  └
                </span>
                <span>{document.author}</span>
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A19E99]">
                CATEGORY
              </dt>
              <dd className="mt-1.5 flex items-baseline gap-1.5 text-sm font-medium text-[#F4F0E8]">
                <span aria-hidden="true" className="font-mono text-xs text-[#E2D8C7]/70">
                  └
                </span>
                <span>{document.category}</span>
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A19E99]">
                PUBLISHED
              </dt>
              <dd className="mt-1.5 flex items-baseline gap-1.5 text-sm font-medium text-[#F4F0E8]">
                <span aria-hidden="true" className="font-mono text-xs text-[#E2D8C7]/70">
                  └
                </span>
                {document.formattedDate ? (
                  <time dateTime={document.date}>{document.formattedDate}</time>
                ) : (
                  <span className="text-[#A19E99]">Undated</span>
                )}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A19E99]">
                READING TIME
              </dt>
              <dd className="mt-1.5 flex items-baseline gap-1.5 text-sm font-medium text-[#F4F0E8]">
                <span aria-hidden="true" className="font-mono text-xs text-[#E2D8C7]/70">
                  └
                </span>
                <span>{document.readingTimeMinutes} min read</span>
              </dd>
            </div>
          </dl>

          <ArticleKindMeta document={document} />
        </div>
      </header>

      {/* 12-column reading body */}
      <div className="grid grid-cols-1 gap-y-8 pt-10 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-4">
          <ArticleRail
            title={document.title}
            category={document.category}
            canonicalPath={document.canonicalPath}
            markdownUrl={document.markdownUrl}
            rawMarkdown={document.rawMarkdown}
            readingTimeMinutes={document.readingTimeMinutes}
            sections={document.sections}
          />
        </div>

        <div data-article-body="" className="min-w-0 lg:col-span-8">
          <ArticleMobileTree sections={document.sections} />

          {document.content.trim().length > 0 && (
            <div className="moon-surface rounded-[28px] p-6 sm:p-10">
              <ArticleProse content={document.content} />
            </div>
          )}

          <ArticleMobileShare
            title={document.title}
            canonicalPath={document.canonicalPath}
            markdownUrl={document.markdownUrl}
            rawMarkdown={document.rawMarkdown}
          />
        </div>
      </div>
    </article>
  );
}
