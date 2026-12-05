import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  images: {
    // AVIF first: the hero portrait is the LCP element on mobile.
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  pageExtensions: ["ts", "tsx", "mdx"],
};

// Blog posts live in content/blog/*.mdx. Plugins are named by string so Turbopack can load them.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-gfm"],
    rehypePlugins: [
      [
        "rehype-pretty-code",
        { theme: { light: "github-light", dark: "github-dark-dimmed" }, keepBackground: false },
      ],
    ],
  },
});

export default withMDX(nextConfig);
