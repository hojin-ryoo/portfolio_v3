import { getAllPosts, type BlogPost } from "./mdx";
import { projects, type Project } from "./projects";

const SITE_ORIGIN = "https://hojin-ryoo.dev";
const DEFAULT_AUTHOR = "Hojin Ryoo";
const WORDS_PER_MINUTE = 220;

export interface ArticleHeadingSubItem {
  id: string;
  text: string;
}

export interface ArticleSectionNode {
  id: string;
  text: string;
  level: 2 | 3;
  children: ArticleHeadingSubItem[];
}

export type ArticleKind = "blog" | "project";

interface ArticleDocumentBase {
  slug: string;
  title: string;
  description: string;
  date: string;
  formattedDate: string;
  author: string;
  category: string;
  readingTimeMinutes: number;
  canonicalPath: string;
  markdownUrl: string;
  rawMarkdown: string;
  content: string;
  sections: ArticleSectionNode[];
  backHref: string;
  backLabel: string;
}

export type ArticleDocument =
  | (ArticleDocumentBase & {
      kind: "blog";
      tags: string[];
    })
  | (ArticleDocumentBase & {
      kind: "project";
      techStack: string[];
      githubUrl?: string;
      liveUrl?: string;
    });

export type FinderCategory = "ALL" | "PAGES" | "WRITING" | "PROJECTS";

export interface FinderEntry {
  id: string;
  title: string;
  href: string;
  category: Exclude<FinderCategory, "ALL">;
  badge: string;
  readingTimeMinutes?: number;
  keywords: string;
}

export interface FormatRawArticleMarkdownInput {
  title: string;
  author: string;
  category: string;
  formattedDate: string;
  canonicalPath: string;
  description?: string;
  content: string;
  tags?: readonly string[];
  githubUrl?: string;
  liveUrl?: string;
}

export function createSlugger(): (text: string) => string {
  const used = new Set<string>();

  return (rawText: string): string => {
    const base = rawText
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const stem = base.length > 0 ? base : "section";
    if (!used.has(stem)) {
      used.add(stem);
      return stem;
    }

    let suffix = 2;
    while (used.has(`${stem}-${suffix}`)) {
      suffix += 1;
    }

    const unique = `${stem}-${suffix}`;
    used.add(unique);
    return unique;
  };
}

export function stripInlineMarkdown(raw: string): string {
  return raw
    .replace(/\s+#+\s*$/, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\[[^\]]*\]/g, "$1")
    .replace(/`+([^`]*)`+/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/(\*\*\*|___)(.*?)\1/g, "$2")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/\\([\\`*_{}[\]()#+\-.!>~|])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractArticleSections(markdown: string): ArticleSectionNode[] {
  const sections: ArticleSectionNode[] = [];
  const slugger = createSlugger();
  const lines = markdown.split(/\r?\n/);

  let activeFenceChar: "`" | "~" | null = null;
  let activeFenceLength = 0;
  let currentH2: ArticleSectionNode | null = null;

  for (const line of lines) {
    const trimmedStart = line.trimStart();

    if (activeFenceChar !== null) {
      const closeMatch = trimmedStart.match(/^(`{3,}|~{3,})\s*$/);
      if (
        closeMatch &&
        closeMatch[1][0] === activeFenceChar &&
        closeMatch[1].length >= activeFenceLength
      ) {
        activeFenceChar = null;
        activeFenceLength = 0;
      }
      continue;
    }

    const openMatch = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (openMatch) {
      activeFenceChar = openMatch[1][0] === "~" ? "~" : "`";
      activeFenceLength = openMatch[1].length;
      continue;
    }

    const headingMatch = line.match(/^\s{0,3}(#{2,3})\s+(.+?)\s*$/);
    if (!headingMatch) {
      continue;
    }

    const hashes = headingMatch[1];
    const text = stripInlineMarkdown(headingMatch[2]);
    if (!text) {
      continue;
    }

    const id = slugger(text);

    if (hashes.length === 2) {
      const node: ArticleSectionNode = {
        id,
        text,
        level: 2,
        children: [],
      };
      sections.push(node);
      currentH2 = node;
    } else if (currentH2 !== null) {
      currentH2.children.push({ id, text });
    } else {
      sections.push({
        id,
        text,
        level: 3,
        children: [],
      });
    }
  }

  return sections;
}

export function estimateReadingTimeMinutes(markdown: string): number {
  const cleaned = markdown
    .replace(/^\s{0,3}(?:`{3,}|~{3,})[^\n]*$/gm, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[`*_~#>|]/g, " ")
    .trim();

  if (!cleaned) {
    return 1;
  }

  const words = cleaned.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatArticleDate(rawDate: string | undefined): string {
  if (!rawDate) {
    return "";
  }

  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return rawDate;
  }

  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatRawArticleMarkdown(
  input: FormatRawArticleMarkdownInput
): string {
  const metaLines: string[] = [
    `Author: ${input.author}`,
    `Category: ${input.category}`,
  ];

  if (input.formattedDate) {
    metaLines.push(`Published: ${input.formattedDate}`);
  }

  metaLines.push(`URL: ${SITE_ORIGIN}${input.canonicalPath}`);

  if (input.tags && input.tags.length > 0) {
    metaLines.push(`Tags: ${input.tags.join(", ")}`);
  }

  if (input.githubUrl) {
    metaLines.push(`GitHub: ${input.githubUrl}`);
  }

  if (input.liveUrl) {
    metaLines.push(`Live Demo: ${input.liveUrl}`);
  }

  const sections: string[] = [`# ${input.title}`];

  if (input.description && input.description.trim().length > 0) {
    sections.push(`> ${input.description.trim()}`);
  }

  sections.push(metaLines.join("\n"), "---", input.content.trim());

  return `${sections.join("\n\n")}\n`;
}

export function buildBlogArticleDocument(post: BlogPost): ArticleDocument {
  const canonicalPath = `/blog/${post.slug}`;
  const markdownUrl = `/blog/${post.slug}.md`;
  const category = post.category || "Field Note";
  const formattedDate = formatArticleDate(post.date);
  const tags = post.tags ?? [];
  const sections = extractArticleSections(post.content);
  const readingTimeMinutes = estimateReadingTimeMinutes(post.content);
  const rawMarkdown = formatRawArticleMarkdown({
    title: post.title,
    author: DEFAULT_AUTHOR,
    category,
    formattedDate,
    canonicalPath,
    description: post.description,
    content: post.content,
    tags,
  });

  return {
    kind: "blog",
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    formattedDate,
    author: DEFAULT_AUTHOR,
    category,
    readingTimeMinutes,
    canonicalPath,
    markdownUrl,
    rawMarkdown,
    content: post.content,
    sections,
    backHref: "/blog",
    backLabel: "Back to Writing",
    tags,
  };
}

export function buildProjectArticleDocument(project: Project): ArticleDocument {
  const canonicalPath = `/projects/${project.slug}`;
  const markdownUrl = `/projects/${project.slug}.md`;
  const category = "Case Study";
  const date = project.timestamp ?? "";
  const formattedDate = formatArticleDate(date);
  const content = project.content ?? "";
  const sections = extractArticleSections(content);
  const readingTimeMinutes = estimateReadingTimeMinutes(content);
  const rawMarkdown = formatRawArticleMarkdown({
    title: project.title,
    author: DEFAULT_AUTHOR,
    category,
    formattedDate,
    canonicalPath,
    description: project.description,
    content,
    tags: project.techStack,
    githubUrl: project.githubUrl,
    liveUrl: project.liveUrl,
  });

  return {
    kind: "project",
    slug: project.slug,
    title: project.title,
    description: project.description,
    date,
    formattedDate,
    author: DEFAULT_AUTHOR,
    category,
    readingTimeMinutes,
    canonicalPath,
    markdownUrl,
    rawMarkdown,
    content,
    sections,
    backHref: "/projects",
    backLabel: "Back to Projects",
    techStack: project.techStack,
    githubUrl: project.githubUrl,
    liveUrl: project.liveUrl,
  };
}

const PRIMARY_PAGE_ENTRIES: readonly FinderEntry[] = [
  {
    id: "page-home",
    title: "Home",
    href: "/",
    category: "PAGES",
    badge: "PAGE",
    keywords: "home hub portfolio hojin ryoo lead ai engineer pwc",
  },
  {
    id: "page-about",
    title: "About",
    href: "/about",
    category: "PAGES",
    badge: "PAGE",
    keywords: "about bio background experience resume press kit career education",
  },
  {
    id: "page-projects",
    title: "Projects",
    href: "/projects",
    category: "PAGES",
    badge: "PAGE",
    keywords: "projects case studies work portfolio ai ml web",
  },
  {
    id: "page-writing",
    title: "Writing",
    href: "/blog",
    category: "PAGES",
    badge: "PAGE",
    keywords: "writing blog posts articles field notes events speaking",
  },
  {
    id: "page-contact",
    title: "Contact",
    href: "/contact",
    category: "PAGES",
    badge: "PAGE",
    keywords: "contact email booking calendar call github linkedin twitter",
  },
];

export function getFinderEntries(): FinderEntry[] {
  const postEntries: FinderEntry[] = getAllPosts().map((post) => ({
    id: `blog-${post.slug}`,
    title: post.title,
    href: `/blog/${post.slug}`,
    category: "WRITING",
    badge: "ARTICLE",
    readingTimeMinutes: estimateReadingTimeMinutes(post.content),
    keywords: [
      post.title,
      post.description,
      post.category ?? "",
      ...(post.tags ?? []),
      post.slug,
    ]
      .join(" ")
      .toLowerCase(),
  }));

  const projectEntries: FinderEntry[] = projects.map((project) => ({
    id: `project-${project.slug}`,
    title: project.title,
    href: `/projects/${project.slug}`,
    category: "PROJECTS",
    badge: "PROJECT",
    readingTimeMinutes: estimateReadingTimeMinutes(project.content ?? ""),
    keywords: [
      project.title,
      project.description,
      ...project.techStack,
      project.slug,
    ]
      .join(" ")
      .toLowerCase(),
  }));

  return [...PRIMARY_PAGE_ENTRIES, ...postEntries, ...projectEntries];
}
