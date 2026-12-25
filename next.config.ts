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
};

export default nextConfig;
