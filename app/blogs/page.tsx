import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import { blog, getExploring, getPosts, getTopics, nowExploring } from "@/lib/blog";
import { site, socials } from "@/lib/data";
import { SocialIcon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { EmptyShelf, PostList } from "@/components/blog/PostList";
import { PostByline, TopicLinks } from "@/components/blog/PostMeta";
import { RandomPost } from "@/components/blog/RandomPost";

export const metadata: Metadata = {
  title: { absolute: `${site.name}'s ${blog.name}` },
  description: blog.tagline,
};

/** Eyebrow, serif heading and an optional intro: the portfolio's section heading, quieter. */
function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  action,
}: {
  id: string;
  eyebrow: string;
  title?: string;
  intro?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-primary-300 to-lilac" />
          {title ? eyebrow : <span id={id}>{eyebrow}</span>}
        </p>
        {title && (
          <h2 id={id} className="mt-4 font-serif text-[clamp(1.9rem,1.5rem+1.6vw,2.75rem)] leading-tight tracking-tight text-foreground">
            {title}
          </h2>
        )}
        {intro && <p className="mt-3 font-reading text-[1.1rem] leading-relaxed text-muted-foreground">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export default async function BlogHome() {
  const [posts, exploring, topics] = await Promise.all([getPosts(), getExploring(nowExploring), getTopics()]);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const latest = posts.filter((p) => p !== featured).slice(0, 6);
  const pinned = posts.filter((p) => p.pinned && p !== featured).slice(0, 3);
  const counts = new Map(topics.map((t) => [t.slug, posts.filter((p) => p.topics.includes(t.slug)).length]));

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
        <h1 className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">
          {site.name}&apos;s {blog.name}
        </h1>
        <p className="mt-6 max-w-4xl font-serif text-display tracking-[-0.02em] text-foreground">
          Things I encounter, learn, <em className="text-gradient pr-2">question</em>, build, and experience.
        </p>
        <p className="mt-8 max-w-2xl font-reading text-lead text-muted-foreground">{blog.intro}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={`${blog.path}/archive`}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] transition-colors hover:bg-primary-600"
          >
            Browse everything <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <RandomPost slugs={posts.map((p) => p.slug)} />
          <Link
            href={`${blog.path}/subscribe`}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card/60 px-4 text-sm text-foreground transition-colors hover:border-primary-300"
          >
            <Rss className="h-4 w-4 text-accent-text" aria-hidden="true" /> RSS
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-24 px-4 pb-28 sm:px-6 lg:px-8">
        {!featured ? (
          <EmptyShelf>The first pieces are being written. Subscribe to the RSS feed, or come back soon.</EmptyShelf>
        ) : (
          <>
            <section aria-labelledby="featured">
              <SectionHead id="featured-label" eyebrow={featured.featured ? "Featured" : "Latest"} />
              <Reveal as="article" className="grid gap-8 border-t border-border pt-10 md:grid-cols-[1fr_16rem]">
                <div>
                  <PostByline date={featured.date} readingMinutes={featured.readingMinutes} format={featured.format} />
                  <h2 id="featured" className="mt-4 font-serif text-h2 tracking-tight">
                    <Link href={`${blog.path}/${featured.slug}`} className="transition-colors hover:text-accent-text">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-2xl font-reading text-lead text-muted-foreground">
                    {featured.subtitle ?? featured.description}
                  </p>
                  <Link href={`${blog.path}/${featured.slug}`} className="mt-7 inline-flex items-center gap-2 text-sm text-foreground">
                    <span className="link-draw pb-0.5">Read it</span>
                    <ArrowRight className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  </Link>
                </div>
                <TopicLinks slugs={featured.topics} className="content-start md:flex-col md:items-start" />
              </Reveal>
            </section>

            {latest.length > 0 && (
              <section aria-labelledby="latest">
                <SectionHead
                  id="latest"
                  eyebrow="Latest"
                  title="Fresh from the notebook"
                  intro="Recent thoughts, discoveries, experiences, and things I've found worth putting into words. Some are long reads. Some are quick notes. Some are ideas I'm still figuring out."
                  action={
                    <Link href={`${blog.path}/archive`} className="text-sm text-muted-foreground hover:text-foreground">
                      All posts →
                    </Link>
                  }
                />
                <PostList posts={latest} />
              </section>
            )}

            {pinned.length > 0 && (
              <section aria-labelledby="start-here">
                <SectionHead
                  id="start-here"
                  eyebrow="Start here"
                  title="New around here?"
                  intro="A few pieces that offer a glimpse into how I think, what interests me, and the kinds of things I enjoy exploring. Consider these a starting point. There's plenty more to wander into."
                />
                <PostList posts={pinned} />
              </section>
            )}
          </>
        )}

        <section aria-labelledby="topics">
          <SectionHead
            id="topics"
            eyebrow="What I write about"
            intro="I have never been particularly good at sticking to one interest. Fortunately, this notebook doesn't require me to."
          />
          <ul className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((t) => (
              <li
                key={t.slug}
                className="border-b border-border sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r"
              >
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

        <section aria-labelledby="exploring">
          <SectionHead
            id="exploring"
            eyebrow="Currently exploring"
            intro="A small snapshot of what's occupying my mind beyond the articles published here. This section changes as my interests, projects, and curiosities evolve."
          />
          <dl className="grid border-t border-border sm:grid-cols-2">
            {exploring.map((n) => (
              <div key={n.label} className="border-b border-border py-5 sm:odd:pr-8 sm:even:border-l sm:even:pl-8">
                <dt className="font-mono text-xs uppercase tracking-wider text-accent-text">{n.label}</dt>
                <dd className="mt-2 font-reading text-[1.05rem] leading-relaxed text-foreground">{n.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="author" className="grid gap-10 md:grid-cols-[1fr_18rem]">
          <div>
            <SectionHead id="author" eyebrow="Who's writing?" title="Hey, I'm Nezira." />
            <div className="space-y-4 font-reading text-[1.15rem] leading-relaxed text-foreground/90">
              <p>I&apos;m a Software Engineering student, product builder, and curious human based in Addis Ababa, Ethiopia.</p>
              <p>
                I enjoy building things, exploring unfamiliar subjects, connecting ideas, and doing hard things that teach me
                something along the way. My interests stretch far beyond technology, and I&apos;m equally happy discussing a
                software architecture decision, an interesting business model, a historical event, or something I recently
                learned from a book.
              </p>
              <p>
                I don&apos;t claim to have everything figured out. I&apos;m learning, experimenting, changing my mind, and
                collecting experiences as I go.
              </p>
              <p>
                This notebook is my attempt to document some of that journey, one thought, discovery, and experience at a
                time.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`${blog.path}/about`}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] transition-colors hover:bg-primary-600"
              >
                More about this notebook
              </Link>
              <Link
                href="/"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card/60 px-4 text-sm text-foreground transition-colors hover:border-primary-300"
              >
                Explore my portfolio <ArrowRight className="h-4 w-4 text-accent-text" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <aside className="self-end rounded-lg border border-border bg-card/70 p-6">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-md bg-primary font-serif text-xl italic text-primary-foreground"
            >
              NW
            </span>
            <p className="mt-4 font-serif text-xl">{site.name}</p>
            <p className="text-sm text-muted-foreground">{site.location}</p>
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
          </aside>
        </section>

        <section aria-labelledby="last-thing" className="border-t border-border pt-16 text-center">
          <p id="last-thing" className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            One last thing
          </p>
          <p className="mx-auto mt-6 max-w-2xl font-reading text-[clamp(1.25rem,1.1rem+0.6vw,1.6rem)] leading-snug text-foreground">
            If something here makes you curious, challenges an assumption, teaches you something, or sends you down a rabbit
            hole of your own, then I&apos;m glad you stopped by.
          </p>
          <p className="mt-6 font-serif text-2xl italic text-accent-text">There&apos;s always something more to learn.</p>
        </section>
      </div>
    </>
  );
}
