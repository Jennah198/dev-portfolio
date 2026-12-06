import type { Metadata } from "next";
import Link from "next/link";
import { blog, getAllTags, getPosts, getTopics } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Topics",
  description: "The subjects this notebook keeps coming back to.",
  alternates: { canonical: `${blog.path}/topics` },
};

export default async function TopicsPage() {
  const [posts, tags, topics] = await Promise.all([getPosts(), getAllTags(), getTopics()]);
  return (
    <div className="mx-auto max-w-4xl px-4 pb-28 pt-36 sm:px-6 sm:pt-44">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">Topics</p>
      <h1 className="mt-5 font-serif text-h2 tracking-tight">No single niche, on purpose.</h1>
      <p className="mt-5 max-w-2xl font-reading text-lead text-muted-foreground">
        These are loose shelves, not boundaries. A piece can sit on more than one.
      </p>

      <ol className="mt-14 divide-y divide-border border-y border-border">
        {topics.map((t, i) => {
          const count = posts.filter((p) => p.topics.includes(t.slug)).length;
          return (
            <li key={t.slug}>
              <Link href={`${blog.path}/topics/${t.slug}`} className="group grid gap-2 py-7 sm:grid-cols-[3rem_1fr_auto] sm:gap-6">
                <span className="pt-2 font-mono text-xs text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-serif text-3xl text-foreground transition-colors group-hover:text-accent-text">{t.name}</span>
                  <span className="mt-2 block max-w-xl text-muted-foreground">{t.blurb}</span>
                </span>
                <span className="pt-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {count} {count === 1 ? "piece" : "pieces"}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {tags.length > 0 && (
        <section aria-labelledby="tags" className="mt-20">
          <h2 id="tags" className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Tags</h2>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-sm">
            {tags.map(({ tag, count }) => (
              <li key={tag}>
                <Link href={`${blog.path}/archive?tag=${encodeURIComponent(tag)}`} className="text-muted-foreground hover:text-accent-text">
                  #{tag} <span className="opacity-60">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
