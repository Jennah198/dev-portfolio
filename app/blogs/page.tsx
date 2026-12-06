import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import { blog, getAbout, getExploring, getPosts, nowExploring } from "@/lib/blog";
import { site, socials } from "@/lib/data";
import { SocialIcon } from "@/components/icons";
import { PostBody } from "@/components/blog/PostBody";
import { EmptyShelf } from "@/components/blog/PostList";
import { PostTimeline } from "@/components/blog/PostTimeline";

export const metadata: Metadata = {
  title: { absolute: `${site.name}'s ${blog.name}` },
  description: blog.tagline,
  alternates: { canonical: blog.path },
};

function Eyebrow({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-primary-300 to-lilac" />
      {children}
    </p>
  );
}

/** The heading with Nezira's chosen word in italic colour. */
function Heading({ text, highlight }: { text: string; highlight?: string }) {
  const word = highlight?.trim();
  const at = word ? text.indexOf(word) : -1;
  if (!word || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em className="text-gradient -mr-[0.14em] pr-[0.12em]">{word}</em>
      {text.slice(at + word.length)}
    </>
  );
}

/**
 * The blog's front page and archive in one: who's writing and why, what's on her
 * mind, then every published piece, newest first. All text comes from the Studio
 * ("Blog intro & about", "Currently exploring" and the posts).
 */
export default async function BlogHome() {
  const [about, posts, exploring] = await Promise.all([getAbout(), getPosts(), getExploring(nowExploring)]);
  const links =
    about.links ??
    socials
      .filter((s) => s.href.startsWith("http") || s.href.startsWith("mailto:"))
      .map((s) => ({ label: s.label, href: s.href, icon: s.icon }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.name}'s ${blog.name}`,
    description: about.subtitle ?? blog.tagline,
    url: `${site.url}${blog.path}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Introduction */}
      <header className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 sm:pt-44 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">
          {site.name}&apos;s {blog.name}
        </p>
        <h1 className="mt-6 max-w-4xl font-serif text-display tracking-[-0.02em] text-foreground">
          <Heading text={about.heading} highlight={about.highlight} />
        </h1>
        {about.subtitle && <p className="mt-8 max-w-2xl font-reading text-lead text-muted-foreground">{about.subtitle}</p>}
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="#archive"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] transition-colors hover:bg-primary-600"
          >
            Read the archive <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={`${blog.path}/topics`}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card/60 px-4 text-sm text-foreground transition-colors hover:border-primary-300"
          >
            Topics &amp; search
          </Link>
          <Link
            href={`${blog.path}/subscribe`}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card/60 px-4 text-sm text-foreground transition-colors hover:border-primary-300"
          >
            <Rss className="h-4 w-4 text-accent-text" aria-hidden="true" /> RSS
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-24 px-4 pb-28 sm:px-6 lg:px-8">
        {/* Who I am, why I write */}
        {about.sections.length > 0 && (
          <div className="prose-notebook max-w-3xl border-t border-border pt-14">
            {about.sections.map((s, i) => (
              <section key={`${s.title}-${i}`} className="[&+section]:mt-12">
                <h2>{s.title}</h2>
                <PostBody value={s.body} />
              </section>
            ))}
          </div>
        )}

        <section aria-labelledby="exploring">
          <Eyebrow id="exploring">Currently exploring</Eyebrow>
          <p className="mt-3 max-w-2xl font-reading text-[1.1rem] leading-relaxed text-muted-foreground">
            A small snapshot of what&apos;s occupying my mind beyond the articles published here. This section changes as my
            interests, projects, and curiosities evolve.
          </p>
          <dl className="mt-8 grid border-t border-border sm:grid-cols-2">
            {exploring.map((n) => (
              <div key={n.label} className="border-b border-border py-5 sm:odd:pr-8 sm:even:border-l sm:even:pl-8">
                <dt className="font-mono text-xs uppercase tracking-wider text-accent-text">{n.label}</dt>
                <dd className="mt-2 font-reading text-[1.05rem] leading-relaxed text-foreground">{n.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="archive-title" id="archive" className="scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <Eyebrow>Archive</Eyebrow>
              <h2 id="archive-title" className="mt-4 font-serif text-[clamp(1.9rem,1.5rem+1.6vw,2.75rem)] leading-tight tracking-tight">
                Everything I&apos;ve written
              </h2>
            </div>
            <Link href={`${blog.path}/topics`} className="text-sm text-muted-foreground hover:text-foreground">
              Search or browse by topic →
            </Link>
          </div>
          <div className="mt-6">
            {posts.length === 0 ? (
              <EmptyShelf>The first pieces are being written. Subscribe to the RSS feed, or come back soon.</EmptyShelf>
            ) : (
              <PostTimeline posts={posts} />
            )}
          </div>
        </section>

        <section aria-labelledby="say-hello" className="rounded-lg border border-border bg-card/70 p-6 sm:p-8">
          <h2 id="say-hello" className="font-serif text-2xl">{about.contactTitle}</h2>
          {about.contactText && <p className="mt-2 text-muted-foreground">{about.contactText}</p>}
          {links.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {links.map((l) => (
                <li key={`${l.label}-${l.href}`}>
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-background/60 px-3 text-sm text-foreground transition-colors hover:border-primary-300"
                  >
                    <SocialIcon icon={l.icon} className="h-4 w-4" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-6 text-sm text-muted-foreground">
            Looking for my work instead? <Link href="/" className="link-draw pb-0.5 text-foreground">Visit the portfolio</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
