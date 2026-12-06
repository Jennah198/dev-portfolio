import type { PostMeta } from "@/lib/blog";
import { PostRow } from "@/components/blog/PostList";

type Row = Parameters<typeof PostRow>[0]["post"];

/** Posts newest first, grouped under their year. */
export function PostTimeline({ posts }: { posts: (Row | PostMeta)[] }) {
  const years = [...new Set(posts.map((p) => p.date.slice(0, 4)))];
  return (
    <>
      {years.map((year) => (
        <section key={year} aria-labelledby={`y-${year}`} className="mt-10 first:mt-0">
          <h3 id={`y-${year}`} className="font-serif text-h3 text-foreground">{year}</h3>
          {/* Solid cards, so the posts stand out from the page's coloured background. */}
          <ol className="mt-4 space-y-3">
            {posts
              .filter((p) => p.date.startsWith(year))
              .map((p) => (
                <li
                  key={p.slug}
                  className="relative rounded-lg border border-border bg-card px-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.12)] transition-colors hover:border-primary-300 sm:px-7"
                >
                  <PostRow post={p} showYear={false} />
                </li>
              ))}
          </ol>
        </section>
      ))}
    </>
  );
}
