import { formatDate, getPost, getPosts } from "@/lib/blog";
import { blogCard, ogSize } from "@/lib/og-blog";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Blog post";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return blogCard({
    eyebrow: post?.format ?? "Notebook",
    title: post?.title ?? "Notebook",
    footer: post ? `${formatDate(post.date)} · ${post.readingMinutes} min read` : "",
  });
}
