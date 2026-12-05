/**
 * The blog ("/blogs"): configuration, topics, and the post loader.
 *
 * Posts are MDX files in content/blog/<slug>.mdx with YAML frontmatter.
 * They are read at build time, so every blog page is static.
 *
 * Visibility rules (mirroring the TODO convention in lib/data.ts):
 * - `draft: true` posts show in `npm run dev` with a Draft badge and never in production.
 * - posts dated in the future are hidden in production until the next build after that date.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { headingText, slugify } from "@/lib/slug";

export { slugify };
export * from "@/lib/blog-config";
import { topicBySlug, topics } from "@/lib/blog-config";

/* ------------------------------------------------------------------ */
/* Posts                                                              */
/* ------------------------------------------------------------------ */

export type Cover = { src: string; alt: string; width: number; height: number };

export type PostMeta = {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  topics: string[];
  tags: string[];
  /** Free label for the kind of piece: essay, tutorial, note, review… */
  format?: string;
  cover?: Cover;
  featured: boolean;
  pinned: boolean;
  draft: boolean;
  /** Table of contents; defaults to on when the post has three or more sections. */
  toc: boolean;
  readingMinutes: number;
  words: number;
  headings: Heading[];
};

export type Heading = { depth: 2 | 3; text: string; id: string };

/** What the client gets for search and the command palette: no full body. */
export type PostSummary = Pick<
  PostMeta,
  "slug" | "title" | "subtitle" | "description" | "date" | "topics" | "tags" | "format" | "readingMinutes" | "draft"
> & { text: string };

const CONTENT_DIR = join(process.cwd(), "content/blog");
// Static routes under /blogs that a post slug must not shadow.
const RESERVED = new Set(["archive", "about", "topics", "subscribe", "rss.xml", "opengraph-image", "twitter-image"]);
const isDev = process.env.NODE_ENV !== "production";

/** Markdown/MDX source to plain text, good enough for word counts and search. */
function plainText(source: string) {
  return source
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^(import|export)\s.*$/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*_>#~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractHeadings(source: string): Heading[] {
  const withoutCode = source.replace(/```[\s\S]*?```/g, "");
  const headings: Heading[] = [];
  for (const match of withoutCode.matchAll(/^(#{2,3})\s+(.+?)\s*#*$/gm)) {
    const text = headingText(match[2]);
    headings.push({ depth: match[1].length as 2 | 3, text, id: slugify(text) });
  }
  return headings;
}

const asDate = (value: unknown) =>
  value instanceof Date ? value.toISOString().slice(0, 10) : value ? String(value) : undefined;

const asList = (value: unknown) =>
  (Array.isArray(value) ? value : value ? [value] : []).map((v) => String(v).trim()).filter(Boolean);

function readPost(file: string): (PostMeta & { text: string }) | null {
  const slug = file.replace(/\.mdx$/, "");
  const { data, content } = matter(readFileSync(join(CONTENT_DIR, file), "utf8"));

  if (RESERVED.has(slug)) throw new Error(`content/blog/${file}: "${slug}" is a reserved blog route, rename the file.`);
  if (!data.title) throw new Error(`content/blog/${file}: frontmatter needs a title.`);
  const date = asDate(data.date);
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`content/blog/${file}: date must be YYYY-MM-DD.`);

  const postTopics = asList(data.topics);
  for (const t of postTopics) {
    if (!topicBySlug(t)) throw new Error(`content/blog/${file}: unknown topic "${t}". Use one of: ${topics.map((x) => x.slug).join(", ")}.`);
  }

  const draft = data.draft === true;
  const scheduled = date > new Date().toISOString().slice(0, 10);
  if (!isDev && (draft || scheduled)) return null;

  const text = plainText(content);
  const words = text ? text.split(" ").length : 0;
  const headings = extractHeadings(content);

  return {
    slug,
    title: String(data.title),
    subtitle: data.subtitle ? String(data.subtitle) : undefined,
    description: String(data.description ?? data.subtitle ?? text.slice(0, 160)),
    date,
    updated: asDate(data.updated),
    topics: postTopics,
    tags: asList(data.tags).map((t) => t.toLowerCase()),
    format: data.format ? String(data.format) : undefined,
    cover: data.cover,
    featured: data.featured === true,
    pinned: data.pinned === true,
    draft,
    toc: typeof data.toc === "boolean" ? data.toc : headings.filter((h) => h.depth === 2).length >= 3,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    words,
    headings,
    text,
  };
}

let cache: (PostMeta & { text: string })[] | undefined;

function loadAll() {
  if (cache && !isDev) return cache;
  let files: string[] = [];
  try {
    files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));
  } catch {
    // No content folder yet: the blog renders its empty state.
  }
  cache = files
    .map(readPost)
    .filter((p): p is PostMeta & { text: string } => p !== null)
    .sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date)));
  return cache;
}

/** All visible posts, newest first. */
export function getPosts(): PostMeta[] {
  return loadAll().map((post) => {
    const meta: PostMeta & { text?: string } = { ...post };
    delete meta.text;
    return meta;
  });
}

export function getPost(slug: string): PostMeta | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function getSummaries(): PostSummary[] {
  return loadAll().map((p) => ({
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle,
    description: p.description,
    date: p.date,
    topics: p.topics,
    tags: p.tags,
    format: p.format,
    readingMinutes: p.readingMinutes,
    draft: p.draft,
    // Enough body text for full-text search without shipping whole essays.
    text: p.text.slice(0, 4000).toLowerCase(),
  }));
}

/** Posts sharing the most topics and tags, newest first among ties. */
export function getRelated(post: PostMeta, limit = 3): PostMeta[] {
  return getPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score:
        p.topics.filter((t) => post.topics.includes(t)).length * 2 +
        p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

/** Older and newer neighbours in the chronological list. */
export function getNeighbours(slug: string) {
  const posts = getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  return { newer: i > 0 ? posts[i - 1] : undefined, older: i >= 0 ? posts[i + 1] : undefined };
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of getPosts()) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
