"use client";

import type { BlogPost } from "@/lib/mdx";
import { LearnMoreChevron, TiltSurface } from "./motion/primitives";
import { TransitionLink } from "./motion/page-transition";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <TiltSurface className="h-full" maxTilt={6}>
      <TransitionLink
        href={`/blog/${post.slug}`}
        className="moon-surface moon-surface-hover group flex h-full flex-col justify-between rounded-3xl p-6"
      >
        <div>
          <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-[#A19E99]">
            <span>{post.category || post.tags?.[0] || "Note"}</span>
            {formattedDate && <time dateTime={post.date}>{formattedDate}</time>}
          </div>

          <h3 className="mb-2.5 font-[family-name:var(--font-outfit)] text-xl font-semibold tracking-tight text-[#F4F0E8] transition-colors group-hover:text-[#E2D8C7]">
            {post.title}
          </h3>

          <p className="text-sm leading-relaxed text-[#C2BEB6]">
            {post.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E2D8C7]/10 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {post.tags?.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#E2D8C7]/12 bg-[#3A404E]/40 px-2.5 py-0.5 font-mono text-[11px] text-[#C2BEB6]"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="t-learn text-xs font-medium text-[#E2D8C7]">
            <span>Read</span>
            <LearnMoreChevron />
          </span>
        </div>
      </TransitionLink>
    </TiltSurface>
  );
}
