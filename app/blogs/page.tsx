import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import { blog, getPosts, nowExploring, topics } from "@/lib/blog";
import { isTodo, site, socials } from "@/lib/data";
import { Fact, showTodos } from "@/components/TodoNote";
import { SocialIcon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { EmptyShelf, PostList } from "@/components/blog/PostList";
import { PostByline, TopicLinks } from "@/components/blog/PostMeta";
import { RandomPost } from "@/components/blog/RandomPost";

export const metadata: Metadata = {
  title: { absolute: `${site.name}'s ${blog.name}` },
  description: blog.tagline,
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-primary-300 to-lilac" />
      {children}
    </p>
  );
}

export default function BlogHome() {
  const posts = getPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const latest = posts.filter((p) => p !== featured).slice(0, 6);
  const pinned = posts.filter((p) => p.pinned && p !== featured).slice(0, 3);
  const counts = new Map(topics.map((t) => [t.slug, posts.filter((p) => p.topics.includes(t.slug)).length]));
  const exploring = nowExploring.filter((n) => showTodos || !isTodo(n.value));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.name}'s ${blog.name}`,
    description: blog.tagline,
    url: `${site.url}${blog.path}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Masthead */}
      <header className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 sm:pt-44 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">{site.name}&apos;s {blog.name}</p>
        <h1 className="mt-6 max-w-4xl font-serif text-display tracking-[-0.02em] text-foreground">
          Things I encounter, learn, <em className="text-gradient pr-2">question</em>, build and experience.
        </h1>
        <p className="mt-8 max-w-2xl font-reading text-lead text-muted-foreground">{blog.intro}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={`${blog.path}/archive`}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] transition-colors hover:bg-primary-600"
          >
            Browse everything <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <RandomPost slugs={posts.map((p) => p.slug)} />
          <a
            href={`${blog.path}/rss.xml`}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card/60 px-4 text-sm text-foreground transition-colors hover:border-primary-300"
          >
            <Rss className="h-4 w-4 text-accent-text" aria-hidden="true" /> RSS
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-24 px-4 pb-28 sm:px-6 lg:px-8">
        {!featured ? (
          <EmptyShelf>
            The first pieces are being written. Subscribe to the RSS feed, or come back soon.
          </EmptyShelf>
        ) : (
          <>
            {/* Featured */}
            <section aria-labelledby="featured">
              <Eyebrow>{featured.featured ? "Featured" : "Latest"}</Eyebrow>
              <Reveal as="article" className="grid gap-8 border-t border-border pt-10 md:grid-cols-[1fr_16rem]">
                <div>
                  <PostByline date={featured.date} readingMinutes={featured.readingMinutes} format={featured.format} draft={featured.draft} />
                  <h2 id="featured" className="mt-4 font-serif text-h2 tracking-tight">
                    <Link href={`${blog.path}/${featured.slug}`} className="transition-colors hover:text-accent-text">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-2xl font-reading text-lead text-muted-foreground">
                    {featured.subtitle ?? featured.description}
                  </p>
                  <Link
                    href={`${blog.path}/${featured.slug}`}
                    className="mt-7 inline-flex items-center gap-2 text-sm text-foreground"
                  >
                    <span className="link-draw pb-0.5">Read it</span>
                    <ArrowRight className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  </Link>
                </div>
                <TopicLinks slugs={featured.topics} className="content-start md:flex-col md:items-start" />
              </Reveal>
            </section>

            {latest.length > 0 && (
              <section aria-labelledby="latest">
                <div className="flex items-end justify-between gap-4">
                  <Eyebrow>
                    <span id="latest">Latest</span>
                  </Eyebrow>
                  <Link href={`${blog.path}/archive`} className="mb-6 text-sm text-muted-foreground hover:text-foreground">
                    All posts →
                  </Link>
                </div>
                <PostList posts={latest} />
              </section>
            )}

            {pinned.length > 0 && (
              <section aria-labelledby="start-here">
                <Eyebrow>
                  <span id="start-here">Start here</span>
                </Eyebrow>
                <PostList posts={pinned} />
              </section>
            )}
          </>
        )}

        {/* Topics */}
        <section aria-labelledby="topics">
          <Eyebrow>
            <span id="topics">What I write about</span>
          </Eyebrow>
          <ul className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((t) => (
              <li key={t.slug} className="border-b border-border sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r">
                <Link href={`${blog.path}/topics/${t.slug}`} className="group block h-full p-6 transition-colors hover:bg-lilac-soft">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-2xl text-foreground transition-colors group-hover:text-accent-text">{t.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{counts.get(t.slug)}</span>
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{t.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-16 md:grid-cols-2">
          {exploring.length > 0 && (
            <section aria-labelledby="exploring">
              <Eyebrow>
                <span id="exploring">Currently exploring</span>
              </Eyebrow>
              <dl className="divide-y divide-border border-y border-border">
                {exploring.map((n) => (
                  <div key={n.label} className="grid grid-cols-[8rem_1fr] gap-4 py-4">
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{n.label}</dt>
                    <dd className="font-reading text-[1.05rem] text-foreground">
                      <Fact value={n.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section aria-labelledby="author">
            <Eyebrow>
              <span id="author">Who&apos;s writing</span>
            </Eyebrow>
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary font-serif text-xl italic text-primary-foreground"
              >
                NW
              </span>
              <div>
                <p className="font-reading text-[1.1rem] leading-relaxed text-foreground">
                  I&apos;m Nezira, a Software Engineering student and product builder in Addis Ababa. This is where I write about
                  everything else too.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  <Link href={`${blog.path}/about`} className="link-draw pb-0.5 text-foreground">More about this notebook</Link>
                  <Link href="/" className="link-draw pb-0.5 text-foreground">My portfolio</Link>
                </div>
                <ul className="mt-4 flex gap-1">
                  {socials
                    .filter((s) => s.href.startsWith("http"))
                    .map((s) => (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-lilac-soft hover:text-foreground"
                        >
                          <SocialIcon icon={s.icon} className="h-4 w-4" />
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
