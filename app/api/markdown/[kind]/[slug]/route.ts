import {
  buildBlogArticleDocument,
  buildProjectArticleDocument,
  type ArticleKind,
} from "@/lib/article";
import { getPostBySlug } from "@/lib/mdx";
import { getProjectBySlug } from "@/lib/projects";

const SAFE_SLUG_PATTERN = /^[a-zA-Z0-9_-]+$/;

function parseMarkdownKind(rawKind: string): ArticleKind | null {
  if (rawKind === "blog") {
    return "blog";
  }
  if (rawKind === "project" || rawKind === "projects") {
    return "project";
  }
  return null;
}

function notFoundResponse(): Response {
  return new Response("Not Found\n", {
    status: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ kind: string; slug: string }> }
): Promise<Response> {
  const { kind: rawKind, slug } = await context.params;
  const kind = parseMarkdownKind(rawKind);

  if (kind === null || !SAFE_SLUG_PATTERN.test(slug)) {
    return notFoundResponse();
  }

  const doc =
    kind === "blog"
      ? (() => {
          const post = getPostBySlug(slug);
          return post ? buildBlogArticleDocument(post) : null;
        })()
      : (() => {
          const project = getProjectBySlug(slug);
          return project ? buildProjectArticleDocument(project) : null;
        })();

  if (!doc) {
    return notFoundResponse();
  }

  return new Response(doc.rawMarkdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
