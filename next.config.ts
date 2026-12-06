import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first: the hero portrait is the LCP element on mobile.
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  // The blog's Archive and About pages became its front page (and searches moved to Topics).
  async redirects() {
    return [
      { source: "/blogs/archive", has: [{ type: "query", key: "q" }], destination: "/blogs/topics", permanent: true },
      { source: "/blogs/archive", has: [{ type: "query", key: "tag" }], destination: "/blogs/topics", permanent: true },
      { source: "/blogs/archive", destination: "/blogs", permanent: true },
      { source: "/blogs/about", destination: "/blogs", permanent: true },
    ];
  },
};

export default nextConfig;
