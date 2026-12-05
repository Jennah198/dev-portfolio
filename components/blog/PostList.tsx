import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { blog, formatDate, topicBySlug } from "@/lib/blog-config";
import { DraftBadge } from "@/components/blog/PostMeta";

/**
 * Posts as an editorial list: date in the margin, title, one line of description.
 * Rows rather than cards, so a short note and a long essay sit together naturally.
 */
export function PostList({ posts, showYear = true }: { posts: PostMeta[]; showYear?: boolean }) {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostRow post={post} showYear={showYear} />
        </li>
      ))}
    </ol>
  );
}

export function PostRow({ post, showYear = true }: { post: Pick<PostMeta, "slug" | "title" | "description" | "date" | "topics" | "readingMinutes" | "format" | "draft">; showYear?: boolean }) {
  const topic = post.topics[0] ? topicBySlug(post.topics[0]) : undefined;
  return (
    <Link
      href={`${blog.path}/${post.slug}`}
      className="group grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[8.5rem_1fr_auto] sm:py-7"
    >
      <time dateTime={post.date} className="pt-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
        {showYear ? formatDate(post.date, "short") : formatDate(post.date, "short").replace(/\s\d{4}$/, "")}
      </time>
      <span>
        <span className="block font-serif text-[1.65rem] leading-tight tracking-tight text-foreground transition-colors group-hover:text-accent-text">
          {post.title}
        </span>
        <span className="mt-2 block max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">{post.description}</span>
        <span className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {topic && <span className="text-lilac-text">{topic.name}</span>}
          {topic && <span aria-hidden="true">·</span>}
          <span>{post.readingMinutes} min</span>
          {post.format && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.format}</span>
            </>
          )}
          {post.draft && <DraftBadge />}
        </span>
      </span>
      <ArrowUpRight
        className="hidden h-5 w-5 translate-y-1.5 text-muted-foreground transition-all group-hover:-translate-y-0 group-hover:translate-x-0.5 group-hover:text-accent-text sm:block"
        aria-hidden="true"
      />
    </Link>
  );
}

export function EmptyShelf({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-border px-6 py-14 text-center">
      <p className="font-serif text-2xl text-foreground">The pages are still blank.</p>
      <p className="mx-auto mt-3 max-w-md text-muted-foreground">{children}</p>
    </div>
  );
}
