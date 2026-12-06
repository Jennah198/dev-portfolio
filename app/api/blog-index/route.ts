import { getPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

/** Newest posts for the portfolio home and the ⌘K palette, which stay static and fetch this in the browser. */
export async function GET() {
  const posts = (await getPosts()).map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    topics: p.topics,
    format: p.format,
    readingMinutes: p.readingMinutes,
    keywords: `${p.description} ${p.tags.join(" ")}`,
  }));
  return Response.json(posts, { headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } });
}
