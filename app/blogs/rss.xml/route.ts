import { blog, getPosts, topicBySlug } from "@/lib/blog";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const home = `${site.url}${blog.path}`;
  const items = (await getPosts())
    .slice(0, 50)
    .map((p) => {
      const url = `${home}/${p.slug}`;
      return [
        "    <item>",
        `      <title>${esc(p.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(`${p.date}T09:00:00+03:00`).toUTCString()}</pubDate>`,
        `      <description>${esc(p.description)}</description>`,
        ...p.topics.map((t) => `      <category>${esc(topicBySlug(t)?.name ?? t)}</category>`),
        "    </item>",
      ].join("\n");
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${site.name}'s ${blog.name}`)}</title>
    <link>${home}</link>
    <description>${esc(blog.tagline)}</description>
    <language>en</language>
    <atom:link href="${home}/rss.xml" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
