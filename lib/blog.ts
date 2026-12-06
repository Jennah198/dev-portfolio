/**
 * The blog ("/blogs"): posts come from Sanity, where Nezira writes them
 * (see studio/). Pages read Sanity's CDN on every request, so pressing
 * Publish in the Studio shows the post on the site within seconds,
 * with no code change and no redeploy.
 *
 * Only published documents are public; Studio drafts never reach the site.
 * Posts dated in the future stay hidden until that day.
 */
import { cache } from "react";
import { headingText, slugify } from "@/lib/slug";
import { sanity, topics, type Topic } from "@/lib/blog-config";
import { aboutDefaults } from "@/lib/about-defaults";

const isSanityConfigured = /^[a-z0-9]{8}$/.test(sanity.projectId);

export { slugify };
export * from "@/lib/blog-config";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export type SanityImage = { asset?: { _ref: string }; alt?: string; caption?: string };
export type Cover = { src: string; alt: string; width: number; height: number };
export type Heading = { depth: 2 | 3; text: string; id: string };

export type PostMeta = {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  topics: string[];
  tags: string[];
  /** Free label for the kind of piece: Essay, Note, Tutorial… */
  format?: string;
  cover?: Cover;
  featured: boolean;
  pinned: boolean;
  /** Table of contents is shown when the post has three or more sections. */
  toc: boolean;
  readingMinutes: number;
  words: number;
  headings: Heading[];
};

/** What the archive search and the command palette get. */
export type PostSummary = Pick<
  PostMeta,
  "slug" | "title" | "subtitle" | "description" | "date" | "topics" | "tags" | "format" | "readingMinutes"
> & { text: string };

/** Portable Text from Sanity, rendered by components/blog/PostBody.tsx. */
export type PortableBody = unknown[];

/* ------------------------------------------------------------------ */
/* Sanity                                                             */
/* ------------------------------------------------------------------ */

async function query<T>(groq: string, params: Record<string, unknown> = {}): Promise<T> {
  // Not connected to a Sanity project yet: behave like an empty blog instead of erroring.
  if (!isSanityConfigured) return (groq.includes("[0]") ? null : []) as T;
  const url = new URL(`https://${sanity.projectId}.apicdn.sanity.io/v${sanity.apiVersion}/data/query/${sanity.dataset}`);
  url.searchParams.set("query", groq);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(`$${key}`, JSON.stringify(value));
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Sanity query failed (${res.status}): ${await res.text()}`);
  return ((await res.json()) as { result: T }).result;
}

/** cdn.sanity.io address and pixel size for an image, from its asset reference. */
export function imageUrl(image: SanityImage | undefined, width?: number) {
  const ref = image?.asset?._ref;
  const match = ref?.match(/^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/);
  if (!match) return undefined;
  const [, id, w, h, ext] = match;
  const base = `https://cdn.sanity.io/images/${sanity.projectId}/${sanity.dataset}/${id}-${w}x${h}.${ext}`;
  return {
    src: width ? `${base}?w=${width}&auto=format&fit=max` : `${base}?auto=format`,
    srcSet: [480, 800, 1200, 1600].map((x) => `${base}?w=${x}&auto=format&fit=max ${x}w`).join(", "),
    width: Number(w),
    height: Number(h),
  };
}

const today = () => new Date().toISOString().slice(0, 10);

const POST_FIELDS = `
  "slug": slug.current,
  title, subtitle, description, date, updated, format, featured, pinned,
  "topics": coalesce(topics, []),
  "tags": coalesce(tags, []),
  cover,
  "text": pt::text(body),
  "headings": body[style in ["h2", "h3"]]{ style, "text": pt::text(@) }
`;

type RawPost = Omit<PostMeta, "cover" | "headings" | "readingMinutes" | "words" | "toc" | "featured" | "pinned"> & {
  cover?: SanityImage;
  featured?: boolean;
  pinned?: boolean;
  text?: string;
  headings?: { style: "h2" | "h3"; text: string }[];
};

function shape(raw: RawPost): PostMeta & { text: string } {
  const text = (raw.text ?? "").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;
  const headings = (raw.headings ?? []).map((h) => {
    const t = headingText(h.text);
    return { depth: (h.style === "h3" ? 3 : 2) as 2 | 3, text: t, id: slugify(t) };
  });
  const img = imageUrl(raw.cover, 1600);
  return {
    ...raw,
    description: raw.description ?? text.slice(0, 160),
    tags: raw.tags.map((t) => t.toLowerCase()),
    featured: raw.featured === true,
    pinned: raw.pinned === true,
    cover: img ? { src: img.src, width: img.width, height: img.height, alt: raw.cover?.alt ?? "" } : undefined,
    toc: headings.filter((h) => h.depth === 2).length >= 3,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    words,
    headings,
    text,
  };
}

/** Every visible post, newest first. Cached per request. Empty (not an error page) if Sanity can't be reached. */
const loadAll = cache(async () => {
  try {
    const raw = await query<RawPost[]>(
      `*[_type == "post" && defined(slug.current) && date <= $today] | order(date desc, title asc) { ${POST_FIELDS} }`,
      { today: today() }
    );
    return raw.map(shape);
  } catch (error) {
    console.error("[blog] could not load posts from Sanity", error);
    return [];
  }
});

function strip(post: PostMeta & { text: string }): PostMeta {
  const meta: PostMeta & { text?: string } = { ...post };
  delete meta.text;
  return meta;
}

export async function getPosts(): Promise<PostMeta[]> {
  return (await loadAll()).map(strip);
}

export async function getPost(slug: string): Promise<(PostMeta & { body: PortableBody }) | undefined> {
  const raw = await query<(RawPost & { body: PortableBody }) | null>(
    `*[_type == "post" && slug.current == $slug && date <= $today][0]{ ${POST_FIELDS}, body }`,
    { slug, today: today() }
  );
  if (!raw) return undefined;
  return { ...strip(shape(raw)), body: raw.body ?? [] };
}

export async function getSummaries(): Promise<PostSummary[]> {
  return (await loadAll()).map((p) => ({
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle,
    description: p.description,
    date: p.date,
    topics: p.topics,
    tags: p.tags,
    format: p.format,
    readingMinutes: p.readingMinutes,
    // Enough body text for full-text search without shipping whole essays.
    text: p.text.slice(0, 4000).toLowerCase(),
  }));
}

/** Posts sharing the most topics and tags, newest first among ties. */
export async function getRelated(post: PostMeta, limit = 3): Promise<PostMeta[]> {
  return (await getPosts())
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: p.topics.filter((t) => post.topics.includes(t)).length * 2 + p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

/** Older and newer neighbours in the chronological list. */
export async function getNeighbours(slug: string) {
  const posts = await getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  return { newer: i > 0 ? posts[i - 1] : undefined, older: i >= 0 ? posts[i + 1] : undefined };
}

export async function getAllTags(): Promise<{ tag: string; count: number }[]> {
  const counts = new Map<string, number>();
  for (const p of await getPosts()) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** "Currently exploring" from the Studio; the defaults in blog-config until it's filled in there. */
export async function getExploring(fallback: { label: string; value: string }[]) {
  try {
    const doc = await query<{ items?: { label: string; value: string }[] } | null>(`*[_id == "exploring"][0]{ items }`);
    return doc?.items?.length ? doc.items : fallback;
  } catch {
    return fallback;
  }
}

/* ------------------------------------------------------------------ */
/* About page                                                         */
/* ------------------------------------------------------------------ */

export type ContactLink = { label: string; href: string; icon: "email" | "github" | "linkedin" | "x" | "telegram" | "phone" | "web" };

export type About = {
  heading: string;
  highlight?: string;
  subtitle?: string;
  sections: { title: string; body: PortableBody }[];
  topicsTitle: string;
  /** Topic descriptions written in the Studio, by topic slug. */
  blurbs: Record<string, string>;
  contactTitle: string;
  contactText?: string;
  /** Undefined until buttons are added in the Studio; the page then uses the site's socials. */
  links?: ContactLink[];
};

/** Plain paragraphs as Portable Text, so defaults and Studio text render the same way. */
const toBlocks = (paragraphs: string[]): PortableBody =>
  paragraphs.map((text, i) => ({
    _type: "block",
    _key: `p${i}`,
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `s${i}`, text, marks: [] }],
  }));

/** What a non-technical editor types ("me@x.com", "+251…", "x.com/me") turned into a working link. */
function toHref(url: string) {
  const u = url.trim();
  if (/^(https?:|mailto:|tel:|\/)/i.test(u)) return u;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u)) return `mailto:${u}`;
  if (/^\+?[\d\s()-]{7,}$/.test(u)) return `tel:${u.replace(/[^\d+]/g, "")}`;
  return `https://${u}`;
}

const defaultAbout: About = {
  ...aboutDefaults,
  sections: aboutDefaults.sections.map((s) => ({ title: s.title, body: toBlocks(s.paragraphs) })),
  blurbs: {},
};

/** The "About page" document from the Studio, with Nezira's original text filling any empty field. */
export const getAbout = cache(async (): Promise<About> => {
  try {
    const doc = await query<{
      heading?: string;
      highlight?: string;
      subtitle?: string;
      sections?: { title?: string; body?: PortableBody }[];
      topicsTitle?: string;
      topics?: { slug?: string; blurb?: string }[];
      contactTitle?: string;
      contactText?: string;
      links?: { label?: string; url?: string; icon?: ContactLink["icon"] }[];
    } | null>(`*[_id == "about"][0]{ heading, highlight, subtitle, sections, topicsTitle, topics, contactTitle, contactText, links }`);
    if (!doc) return defaultAbout;
    const sections = (doc.sections ?? []).filter((s) => s.title).map((s) => ({ title: s.title!, body: s.body ?? [] }));
    const links = (doc.links ?? [])
      .filter((l) => l.label && l.url)
      .map((l) => ({ label: l.label!, href: toHref(l.url!), icon: l.icon ?? "web" }));
    return {
      heading: doc.heading || defaultAbout.heading,
      highlight: doc.heading ? doc.highlight : defaultAbout.highlight,
      subtitle: doc.subtitle ?? defaultAbout.subtitle,
      sections: doc.sections ? sections : defaultAbout.sections,
      topicsTitle: doc.topicsTitle || defaultAbout.topicsTitle,
      blurbs: Object.fromEntries((doc.topics ?? []).filter((t) => t.slug && t.blurb).map((t) => [t.slug!, t.blurb!])),
      contactTitle: doc.contactTitle || defaultAbout.contactTitle,
      contactText: doc.contactText ?? defaultAbout.contactText,
      links: doc.links ? links : undefined,
    };
  } catch (error) {
    console.error("[blog] could not load the About page from Sanity", error);
    return defaultAbout;
  }
});

/** Topics with descriptions edited in the Studio (About page → What I write about) taking precedence. */
export async function getTopics(): Promise<Topic[]> {
  const { blurbs } = await getAbout();
  return topics.map((t) => ({ ...t, blurb: blurbs[t.slug] ?? t.blurb }));
}
