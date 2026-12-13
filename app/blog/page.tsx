import { getAllPosts } from "@/lib/mdx";
import BlogCard from "../components/BlogCard";
import { RevealText } from "../components/motion/primitives";

export const metadata = {
  title: "Writing & Field Notes | Hojin Ryoo",
  description:
    "Event recaps, AI engineering insights, career milestones, and tutorials.",
};

export default function Blog() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <RevealText
          immediate
          staggerMs={60}
          className="space-y-3"
          lines={[
            <p
              key="eyebrow"
              className="font-mono text-xs uppercase tracking-[0.2em] text-[#A19E99]"
            >
              Writing &amp; Field Notes
            </p>,
            <h1
              key="h1"
              className="font-[family-name:var(--font-outfit)] text-4xl font-bold tracking-tight sm:text-5xl"
            >
              <span className="moon-text-gradient">Journal &amp; Event Recaps</span>
            </h1>,
            <p key="desc" className="text-base leading-relaxed text-[#D2CEC6]">
              Notes from facilitating AI workshops, building enterprise ML systems,
              and career milestones.
            </p>,
          ]}
        />
      </header>

      {posts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="moon-surface rounded-3xl py-12 text-center">
          <p className="text-[#C2BEB6]">
            No blog posts yet. Check back soon!
          </p>
        </div>
      )}
    </div>
  );
}
