import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostsByTag, getAllTags } from "@/lib/mdx";
import BlogCard from "@/app/components/BlogCard";

interface TagPageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  const tags = getAllTags(posts);
  return tags.map((tag) => ({ tag }));
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const allPosts = getAllPosts();
  const filteredPosts = getPostsByTag(allPosts, decodedTag);

  if (filteredPosts.length === 0) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-[#E2D8C7]/15 bg-[#222836]/60 px-4 py-1.5 font-mono text-xs text-[#E2D8C7] backdrop-blur-md transition-colors hover:border-[#E2D8C7]/35 hover:text-white"
      >
        ← All Writing
      </Link>

      <header className="mb-10 space-y-2.5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]">
          Tag Archive
        </p>
        <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="moon-text-gradient">#{decodedTag}</span>
        </h1>
        <p className="font-mono text-xs text-[#C2BEB6]">
          {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
