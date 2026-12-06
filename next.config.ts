import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first: the hero portrait is the LCP element on mobile.
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  // Pages that moved: the blog's Archive and About became its front page (searches went to Topics),
  // and HMSA went from a case study to "More projects".
  async redirects() {
    return [
      { source: "/blogs/archive", has: [{ type: "query", key: "q" }], destination: "/blogs/topics", permanent: true },
      { source: "/blogs/archive", has: [{ type: "query", key: "tag" }], destination: "/blogs/topics", permanent: true },
      { source: "/blogs/archive", destination: "/blogs", permanent: true },
      { source: "/blogs/about", destination: "/blogs", permanent: true },
      { source: "/work/hmsa-website", destination: "/#work", permanent: true },
    ];
  },
};

export default nextConfig;
