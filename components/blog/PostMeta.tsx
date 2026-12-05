import Link from "next/link";
import { blog, formatDate, topicBySlug } from "@/lib/blog-config";
import { cn } from "@/lib/utils";

/** "12 March 2026 · 6 min read · Essay", in the portfolio's mono caption style. */
export function PostByline({
  date,
  readingMinutes,
  format,
  draft,
  className,
}: {
  date: string;
  readingMinutes: number;
  format?: string;
  draft?: boolean;
  className?: string;
}) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs uppercase tracking-wider text-muted-foreground", className)}>
      <time dateTime={date}>{formatDate(date)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingMinutes} min read</span>
      {format && (
        <>
          <span aria-hidden="true">·</span>
          <span className="text-lilac-text">{format}</span>
        </>
      )}
      {draft && <DraftBadge />}
    </p>
  );
}

export function DraftBadge() {
  return (
    <span className="rounded-md border border-dashed border-lilac bg-lilac-soft px-1.5 py-0.5 text-[10px] text-lilac-text">
      Draft · dev only
    </span>
  );
}

export function TopicLinks({ slugs, className }: { slugs: string[]; className?: string }) {
  if (slugs.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {slugs.map((slug) => {
        const topic = topicBySlug(slug);
        if (!topic) return null;
        return (
          <li key={slug}>
            <Link
              href={`${blog.path}/topics/${slug}`}
              className="inline-flex rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary-300 hover:text-foreground"
            >
              {topic.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function TagLinks({ tags, className }: { tags: string[]; className?: string }) {
  if (tags.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs", className)}>
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`${blog.path}/archive?tag=${encodeURIComponent(tag)}`}
            className="text-muted-foreground transition-colors hover:text-accent-text"
          >
            #{tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
