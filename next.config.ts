import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/press",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/assets/press/hojin-ryoo-resume.pdf",
        destination: "/assets/profile/hojin-ryoo-resume.pdf",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/blog/:slug.md",
        destination: "/api/markdown/blog/:slug",
      },
      {
        source: "/projects/:slug.md",
        destination: "/api/markdown/projects/:slug",
      },
    ];
  },
};

export default nextConfig;
