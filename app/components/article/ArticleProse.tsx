import { isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { createSlugger } from "@/lib/article";
import ArticleCodeBlock from "./ArticleCodeBlock";

export interface ArticleProseProps {
  content: string;
}

function extractNodeText(node: ReactNode): string {
  if (typeof node === "string") {
    return node;
  }
  if (typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractNodeText).join("");
  }
  if (isValidElement<{ children?: ReactNode; alt?: string }>(node)) {
    const childText = extractNodeText(node.props.children);
    if (childText) {
      return childText;
    }
    if (typeof node.props.alt === "string") {
      return node.props.alt;
    }
  }
  return "";
}

function detectCodeLanguage(children: ReactNode): string | null {
  const nodes = Array.isArray(children) ? children : [children];

  for (const child of nodes) {
    if (!isValidElement<{ className?: string }>(child)) {
      continue;
    }
    const className = child.props.className ?? "";
    const match = className.match(/(?:language-|lang-)([a-zA-Z0-9_+-]+)/);
    if (match?.[1]) {
      return match[1];
    }
  }

  return null;
}

export default function ArticleProse({ content }: ArticleProseProps) {
  const slugger = createSlugger();

  const components: Components = {
    h2({ children }) {
      const headingText = extractNodeText(children).replace(/\s+/g, " ").trim();
      const id = slugger(headingText);

      return (
        <h2 id={id} data-article-heading="2" className="group relative scroll-mt-28">
          <span>{children}</span>
          <a
            href={`#${id}`}
            aria-label={`Link to section: ${headingText}`}
            className="article-heading-anchor ml-2 font-mono text-sm font-normal text-[#8F94A0] opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:text-[#E2D8C7]"
          >
            #
          </a>
        </h2>
      );
    },

    h3({ children }) {
      const headingText = extractNodeText(children).replace(/\s+/g, " ").trim();
      const id = slugger(headingText);

      return (
        <h3 id={id} data-article-heading="3" className="group relative scroll-mt-28">
          <span>{children}</span>
          <a
            href={`#${id}`}
            aria-label={`Link to subsection: ${headingText}`}
            className="article-heading-anchor ml-2 font-mono text-xs font-normal text-[#8F94A0] opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:text-[#E2D8C7]"
          >
            #
          </a>
        </h3>
      );
    },

    pre({ children }) {
      const language = detectCodeLanguage(children);
      return <ArticleCodeBlock language={language}>{children}</ArticleCodeBlock>;
    },

    table({ children }) {
      return (
        <div className="my-6 overflow-x-auto rounded-2xl border border-[#E2D8C7]/14 bg-[#181D28]/60">
          <table className="m-0 w-full border-collapse text-sm">{children}</table>
        </div>
      );
    },

    a({ href, children }) {
      const isExternal =
        typeof href === "string" &&
        (href.startsWith("http://") || href.startsWith("https://"));

      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  };

  return (
    <div className="prose article-prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          [
            rehypeHighlight,
            {
              detect: true,
              plainText: ["prompt", "text", "txt"],
            },
          ],
        ]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
