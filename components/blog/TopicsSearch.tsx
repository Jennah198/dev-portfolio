"use client";

import { useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import type { PostSummary } from "@/lib/blog";
import { PostTimeline } from "@/components/blog/PostTimeline";

/**
 * Search across every post. While the box is empty the topic catalogue (children)
 * shows; once you type, matching posts replace it. ?q= and ?tag= in the URL work
 * too, so tag links on posts land here already filtered.
 */
export function TopicsSearch({ posts, children }: { posts: PostSummary[]; children: React.ReactNode }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [tag, setTag] = useState(params.get("tag") ?? "");

  function sync(q: string, t: string) {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (t) search.set("tag", t);
    const qs = search.toString();
    history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  }

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return posts.filter((p) => {
      if (tag && !p.tags.includes(tag)) return false;
      const haystack = `${p.title} ${p.subtitle ?? ""} ${p.description} ${p.tags.join(" ")} ${p.text}`.toLowerCase();
      return words.every((w) => haystack.includes(w));
    });
  }, [posts, query, tag]);

  const searching = Boolean(query.trim() || tag);

  return (
    <div>
      <label className="flex h-12 items-center gap-3 rounded-lg border border-border bg-card/70 px-4 focus-within:border-primary-300">
        <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <span className="sr-only">Search posts</span>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            sync(e.target.value, tag);
          }}
          placeholder="Search titles, ideas, anything…"
          className="h-full flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
        />
      </label>

      {searching ? (
        <div className="mt-6">
          <p className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground" aria-live="polite">
            {results.length} {results.length === 1 ? "piece" : "pieces"}
            {tag && <span className="normal-case tracking-normal text-foreground">tagged #{tag}</span>}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTag("");
                sync("", "");
              }}
              className="inline-flex items-center gap-1 normal-case tracking-normal text-accent-text"
            >
              <X className="h-3 w-3" aria-hidden="true" /> Clear
            </button>
          </p>
          <div className="mt-8">
            {results.length === 0 ? (
              <p className="font-serif text-2xl text-muted-foreground">Nothing here matches that, yet.</p>
            ) : (
              <PostTimeline posts={results} />
            )}
          </div>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
