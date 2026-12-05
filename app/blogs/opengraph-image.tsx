import { blog } from "@/lib/blog-config";
import { site } from "@/lib/data";
import { blogCard, ogSize } from "@/lib/og-blog";

export const alt = `${site.name}'s ${blog.name}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return blogCard({
    eyebrow: "Notebook",
    title: "Things I encounter, learn, question, build and experience.",
    footer: `${site.url.replace("https://", "")}${blog.path}`,
  });
}
