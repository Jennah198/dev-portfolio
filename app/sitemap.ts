import type { MetadataRoute } from "next";
import { caseStudies, site } from "@/lib/data";
import { blog, getPosts, topics } from "@/lib/blog";

// Lists live posts, so it is built per request like the blog.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const posts = await getPosts();
  const blogUrl = `${site.url}${blog.path}`;
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((c) => ({
      url: `${site.url}/work/${c.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    { url: blogUrl, lastModified: posts[0] ? new Date(posts[0].date) : now, changeFrequency: "weekly", priority: 0.9 },
    ...posts.map((p) => ({
      url: `${blogUrl}/${p.slug}`,
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    { url: `${blogUrl}/archive`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${blogUrl}/topics`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    ...topics.map((t) => ({
      url: `${blogUrl}/topics/${t.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.4,
    })),
    { url: `${blogUrl}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${blogUrl}/subscribe`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/cv.md`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
}
