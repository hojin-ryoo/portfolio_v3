import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleReader from "@/app/components/article/ArticleReader";
import { buildBlogArticleDocument } from "@/lib/article";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";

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
}): Promise<Metadata> {
  const resolvedParams = params instanceof Promise ? await params : params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const doc = buildBlogArticleDocument(post);

  return {
    title: `${doc.title} | Writing — Hojin Ryoo`,
    description: doc.description,
    alternates: {
      types: {
        "text/markdown": doc.markdownUrl,
      },
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const doc = buildBlogArticleDocument(post);
  return <ArticleReader document={doc} />;
}
