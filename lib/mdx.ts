import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  content: string;
  tags?: string[];
  category?: string;
}

function normalizeDate(raw: unknown): string {
  if (!raw) return "";
  if (raw instanceof Date) return raw.toISOString().slice(0, 10);
  const str = String(raw).trim();
  const parsed = new Date(str);
  if (!Number.isNaN(parsed.getTime()) && !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return parsed.toISOString().slice(0, 10);
  }
  return str;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(contentDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = path.join(contentDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || "",
        date: normalizeDate(data.date || data.timestamp),
        description: data.description || "",
        content,
        tags: data.tags || [],
        category: data.category || "",
      } as BlogPost;
    });

  return allPostsData.sort((a, b) => {
    const timeA = a.date ? new Date(a.date).getTime() : 0;
    const timeB = b.date ? new Date(b.date).getTime() : 0;
    return timeB - timeA;
  });
}

export function getPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(contentDirectory, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title || "",
    date: normalizeDate(data.date || data.timestamp),
    description: data.description || "",
    content,
    tags: data.tags || [],
    category: data.category || "",
  } as BlogPost;
}

export function getAllTags(posts: BlogPost[]): string[] {
  const tagsSet = new Set<string>();
  posts.forEach((post) => {
    if (post.tags) {
      post.tags.forEach((tag) => tagsSet.add(tag));
    }
  });
  return Array.from(tagsSet).sort();
}

export function getAllCategories(posts: BlogPost[]): string[] {
  const categoriesSet = new Set<string>();
  posts.forEach((post) => {
    if (post.category) {
      categoriesSet.add(post.category);
    }
    if (!post.category && post.tags) {
      post.tags.forEach((tag) => categoriesSet.add(tag));
    }
  });
  return Array.from(categoriesSet).filter((c) => c !== "").sort();
}

export function getPostsByTag(posts: BlogPost[], tag: string): BlogPost[] {
  return posts.filter((post) => post.tags && post.tags.includes(tag));
}

export function getPostsByCategory(
  posts: BlogPost[],
  category: string
): BlogPost[] {
  return posts.filter((post) => {
    if (post.category === category) return true;
    return post.tags && post.tags.includes(category);
  });
}
