import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blog, formatDate, getNeighbours, getPost, getPosts, getRelated } from "@/lib/blog";
import { PostBody } from "@/components/blog/PostBody";
import { site, twitterHandle } from "@/lib/data";
import { PostByline, TagLinks, TopicLinks } from "@/components/blog/PostMeta";
import { PostList } from "@/components/blog/PostList";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { ShareBar } from "@/components/blog/ShareBar";
import { RandomPost } from "@/components/blog/RandomPost";

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const url = `${blog.path}/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.url],
      tags: post.tags,
      images: post.cover
        ? [{ url: post.cover.src, width: post.cover.width, height: post.cover.height, alt: post.cover.alt }]
        : [{ url: `${blog.path}/opengraph-image`, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: twitterHandle,
      images: [post.cover?.src ?? `${blog.path}/opengraph-image`],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const [{ newer, older }, related, all] = await Promise.all([getNeighbours(slug), getRelated(post), getPosts()]);
  const url = `${site.url}${blog.path}/${post.slug}`;
  const showToc = post.toc && post.headings.length > 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url,
    mainEntityOfPage: url,
    keywords: post.tags.join(", "),
    wordCount: post.words,
    image: post.cover?.src ?? `${site.url}${blog.path}/opengraph-image`,
    author: { "@type": "Person", name: site.name, url: site.url },
    publisher: { "@type": "Person", name: site.name, url: site.url },
    isPartOf: { "@type": "Blog", name: `${site.name}'s ${blog.name}`, url: `${site.url}${blog.path}` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ReadingProgress target="article" />

      <article id="article" data-reading className="mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:px-8">
        <header className="mx-auto max-w-3xl">
          <Link href={`${blog.path}/archive`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground" data-print-hide>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All writing
          </Link>
          <PostByline className="mt-10" date={post.date} readingMinutes={post.readingMinutes} format={post.format} />
          <h1 className="mt-5 font-serif text-[clamp(2.4rem,1.6rem+3.6vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-foreground">
            {post.title}
          </h1>
          {post.subtitle && (
            <p className="mt-5 font-reading text-[clamp(1.2rem,1.1rem+0.5vw,1.5rem)] italic leading-snug text-muted-foreground">
              {post.subtitle}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
            <p className="flex items-center gap-3 text-sm">
              <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-md bg-primary font-serif text-[13px] italic text-primary-foreground">
                NW
              </span>
              <span>
                <Link href={`${blog.path}/about`} className="text-foreground hover:text-accent-text">{site.name}</Link>
                {post.updated && post.updated !== post.date && (
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                )}
              </span>
            </p>
            <TopicLinks slugs={post.topics} />
          </div>
        </header>

        {post.cover && (
          <figure className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-lg border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element -- Sanity's CDN already resizes the cover */}
            <img
              src={post.cover.src}
              alt={post.cover.alt}
              width={post.cover.width}
              height={post.cover.height}
              fetchPriority="high"
              className="h-auto w-full"
            />
          </figure>
        )}

        <div className={showToc ? "mt-14 xl:grid xl:grid-cols-[1fr_minmax(0,42rem)_1fr] xl:gap-12" : "mt-14"}>
          {showToc && (
            <aside className="hidden xl:block">
              <TableOfContents headings={post.headings} className="sticky top-32" />
            </aside>
          )}
          <div className="mx-auto max-w-[42rem]">
            {showToc && (
              <details className="mb-10 rounded-lg border border-border bg-card/60 px-5 py-4 xl:hidden" data-print-hide>
                <summary className="cursor-pointer font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  On this page
                </summary>
                <TableOfContents headings={post.headings} className="mt-4 [&>p]:hidden" />
              </details>
            )}
            <div className="prose-notebook">
              <PostBody value={post.body} />
            </div>

            <footer className="mt-16 space-y-6 border-t border-border pt-8" data-print-hide>
              <TagLinks tags={post.tags} />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <ShareBar url={url} title={post.title} />
                <RandomPost slugs={all.map((p) => p.slug)} current={post.slug} />
              </div>
            </footer>
          </div>
        </div>
      </article>

      {(newer || older) && (
        <nav aria-label="More posts" className="mx-auto grid max-w-3xl gap-4 px-4 sm:grid-cols-2 sm:px-6" data-print-hide>
          {older ? (
            <Link href={`${blog.path}/${older.slug}`} className="gradient-border group rounded-lg border border-border bg-card/70 p-5">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Older
              </span>
              <span className="mt-2 block font-serif text-xl leading-snug group-hover:text-accent-text">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link href={`${blog.path}/${newer.slug}`} className="gradient-border group rounded-lg border border-border bg-card/70 p-5 text-right">
              <span className="flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Newer <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 block font-serif text-xl leading-snug group-hover:text-accent-text">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="mx-auto max-w-3xl px-4 pb-28 pt-20 sm:px-6" data-print-hide>
          <h2 id="related" className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            You might also like
          </h2>
          <PostList posts={related} />
        </section>
      )}
      {related.length === 0 && <div className="pb-28" />}
    </>
  );
}
