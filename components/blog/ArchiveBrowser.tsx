"use client";

import { useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import type { PostSummary } from "@/lib/blog";
import { topics } from "@/lib/blog-config";
import { PostRow } from "@/components/blog/PostList";
import { cn } from "@/lib/utils";

const PAGE = 20;

/**
 * The archive: full-text search plus topic and tag filters, grouped by year.
 * Filters live in the URL (?q=&topic=&tag=) so a filtered view can be shared.
 */
export function ArchiveBrowser({ posts, tags }: { posts: PostSummary[]; tags: { tag: string; count: number }[] }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [topic, setTopic] = useState(params.get("topic") ?? "");
  const [tag, setTag] = useState(params.get("tag") ?? "");
  const [limit, setLimit] = useState(PAGE);

  function sync(next: { q?: string; topic?: string; tag?: string }) {
    const merged = { q: query, topic, tag, ...next };
    const search = new URLSearchParams();
    for (const [k, v] of Object.entries(merged)) if (v) search.set(k, v);
    const qs = search.toString();
    history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
    setLimit(PAGE);
  }

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return posts.filter((p) => {
      if (topic && !p.topics.includes(topic)) return false;
      if (tag && !p.tags.includes(tag)) return false;
      if (words.length === 0) return true;
      const haystack = `${p.title} ${p.subtitle ?? ""} ${p.description} ${p.tags.join(" ")} ${p.text}`.toLowerCase();
      return words.every((w) => haystack.includes(w));
    });
  }, [posts, query, topic, tag]);

  const shown = results.slice(0, limit);
  const years = [...new Set(shown.map((p) => p.date.slice(0, 4)))];
  const filtered = Boolean(query || topic || tag);

  const chip = (on: boolean) =>
    cn(
      "rounded-full border px-3 py-1 text-xs transition-colors",
      on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary-300 hover:text-foreground"
    );

  return (
    <div>
      <div className="space-y-5 border-b border-border pb-8">
        <label className="flex h-12 items-center gap-3 rounded-lg border border-border bg-card/70 px-4 focus-within:border-primary-300">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Search posts</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              sync({ q: e.target.value });
            }}
            placeholder="Search titles, ideas, anything…"
            className="h-full flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
          />
        </label>

        <fieldset>
          <legend className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Topic</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!topic} className={chip(!topic)} onClick={() => { setTopic(""); sync({ topic: "" }); }}>
              Everything
            </button>
            {topics.map((t) => (
              <button
                key={t.slug}
                type="button"
                aria-pressed={topic === t.slug}
                className={chip(topic === t.slug)}
                onClick={() => {
                  const next = topic === t.slug ? "" : t.slug;
                  setTopic(next);
                  sync({ topic: next });
                }}
              >
                {t.name}
              </button>
            ))}
          </div>
        </fieldset>

        {tags.length > 0 && (
          <fieldset>
            <legend className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Tags</legend>
            <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs">
              {tags.map(({ tag: t, count }) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={tag === t}
                  onClick={() => {
                    const next = tag === t ? "" : t;
                    setTag(next);
                    sync({ tag: next });
                  }}
                  className={cn("transition-colors", tag === t ? "text-accent-text underline underline-offset-4" : "text-muted-foreground hover:text-foreground")}
                >
                  #{t} <span className="opacity-60">{count}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <p className="mt-6 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground" aria-live="polite">
        {results.length} {results.length === 1 ? "piece" : "pieces"}
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTopic("");
              setTag("");
              sync({ q: "", topic: "", tag: "" });
            }}
            className="inline-flex items-center gap-1 normal-case tracking-normal text-accent-text"
          >
            <X className="h-3 w-3" aria-hidden="true" /> Clear filters
          </button>
        )}
      </p>

      {results.length === 0 ? (
        <p className="mt-10 font-serif text-2xl text-muted-foreground">Nothing here matches that, yet.</p>
      ) : (
        years.map((year) => (
          <section key={year} aria-labelledby={`y-${year}`} className="mt-10">
            <h2 id={`y-${year}`} className="font-serif text-h3 text-foreground">{year}</h2>
            <ol className="mt-2 divide-y divide-border border-y border-border">
              {shown
                .filter((p) => p.date.startsWith(year))
                .map((p) => (
                  <li key={p.slug}>
                    <PostRow post={p} showYear={false} />
                  </li>
                ))}
            </ol>
          </section>
        ))
      )}

      {results.length > limit && (
        <button
          type="button"
          onClick={() => setLimit((l) => l + PAGE)}
          className="mt-10 inline-flex h-11 items-center rounded-full border border-border bg-card/70 px-6 text-sm font-medium hover:border-primary-300"
        >
          Show older posts
        </button>
      )}
    </div>
  );
}
