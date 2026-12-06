import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { blog, getAbout, getSummaries, getTopics } from "@/lib/blog";
import { TopicsSearch } from "@/components/blog/TopicsSearch";

export const metadata: Metadata = {
  title: "Topics",
  description: "Search everything in the notebook, or browse it by topic.",
  alternates: { canonical: `${blog.path}/topics` },
};

/** Search on top, the topic catalogue below; each topic opens its own list of posts. */
export default async function TopicsPage() {
  const [posts, topics, about] = await Promise.all([getSummaries(), getTopics(), getAbout()]);

  const catalogue = (
    <ol className="mt-10 divide-y divide-border border-y border-border">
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
  );

  return (
    <div className="mx-auto max-w-4xl px-4 pb-28 pt-36 sm:px-6 sm:pt-44">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">Topics</p>
      <h1 className="mt-5 font-serif text-h2 tracking-tight">{about.topicsTitle}</h1>
      <p className="mt-5 max-w-2xl font-reading text-lead text-muted-foreground">
        I have never been particularly good at sticking to one interest. Fortunately, this notebook doesn&apos;t require me to.
      </p>

      <div className="mt-12">
        <Suspense fallback={catalogue}>
          <TopicsSearch posts={posts}>{catalogue}</TopicsSearch>
        </Suspense>
      </div>
    </div>
  );
}
