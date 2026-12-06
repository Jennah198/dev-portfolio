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
          <ol className="mt-2 divide-y divide-border border-y border-border">
            {posts
              .filter((p) => p.date.startsWith(year))
              .map((p) => (
                <li key={p.slug}>
                  <PostRow post={p} showYear={false} />
                </li>
              ))}
          </ol>
        </section>
      ))}
    </>
  );
}
