import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/mdx";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Writing — Hojin Ryoo`,
    description: post.description,
  };
}

export default async function BlogPost({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <article className="mx-auto max-w-4xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/15 bg-[#222836]/60 px-4 py-1.5 font-mono text-xs text-[#E2D8C7] backdrop-blur-md transition-colors hover:border-[#E2D8C7]/35 hover:text-white"
      >
        ← Back to Writing
      </Link>

      <div className="moon-surface rounded-[32px] p-6 sm:p-10">
        <header className="mb-10 border-b border-[#E2D8C7]/12 pb-8">
          <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs text-[#A19E99]">
            <span>{post.category || "Field Note"}</span>
            {formattedDate && (
              <>
                <span>·</span>
                <time dateTime={post.date}>{formattedDate}</time>
              </>
            )}
          </div>

          <h1 className="font-[family-name:var(--font-outfit)] text-3xl font-bold tracking-tight text-[#F4F0E8] sm:text-4xl">
            {post.title}
          </h1>

          {post.description && (
            <p className="mt-3 text-base leading-relaxed text-[#C2BEB6]">
              {post.description}
            </p>
          )}

          {post.tags && post.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E2D8C7]/15 bg-[#3A404E]/50 px-3 py-1 font-mono text-[11px] text-[#E2D8C7]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="prose max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </div>
    </article>
  );
}
