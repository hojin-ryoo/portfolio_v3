import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostsByCategory, getAllCategories } from "@/lib/mdx";
import BlogCard from "@/app/components/BlogCard";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  const categories = getAllCategories(posts);
  return categories.map((category) => ({ category }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const decodedCategory = decodeURIComponent(category);
  const allPosts = getAllPosts();
  const filteredPosts = getPostsByCategory(allPosts, decodedCategory);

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
          Category Archive
        </p>
        <h1 className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="moon-text-gradient">{decodedCategory}</span>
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
