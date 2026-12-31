import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleReader from "@/app/components/article/ArticleReader";
import { buildProjectArticleDocument } from "@/lib/article";
import { getProjectBySlug, projects } from "@/lib/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = params instanceof Promise ? await params : params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const doc = buildProjectArticleDocument(project);

  return {
    title: `${doc.title} | Projects — Hojin Ryoo`,
    description: doc.description,
    alternates: {
      types: {
        "text/markdown": doc.markdownUrl,
      },
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const doc = buildProjectArticleDocument(project);
  return <ArticleReader document={doc} />;
}
