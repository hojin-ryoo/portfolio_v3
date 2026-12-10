import { getAllPosts } from "@/lib/mdx";
import { projects } from "@/lib/projects";
import HomeHub from "./components/home-hub";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const featuredProjects = [...featured, ...others].slice(0, 3);
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <HomeHub featuredProjects={featuredProjects} recentPosts={recentPosts} />
  );
}
