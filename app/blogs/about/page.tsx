import type { Metadata } from "next";
import Link from "next/link";
import { blog, getAbout, getTopics } from "@/lib/blog";
import { site, socials } from "@/lib/data";
import { SocialIcon } from "@/components/icons";
import { PostBody } from "@/components/blog/PostBody";

export const metadata: Metadata = {
  title: "About",
  description: `Why ${site.name} keeps a notebook, and what you'll find in it.`,
  alternates: { canonical: `${blog.path}/about` },
};

/** The heading with Nezira's chosen word in italic colour. */
function Heading({ text, highlight }: { text: string; highlight?: string }) {
  const word = highlight?.trim();
  const at = word ? text.indexOf(word) : -1;
  if (!word || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em className="text-gradient pr-1">{word}</em>
      {text.slice(at + word.length)}
    </>
  );
}

/** Everything here is edited in the Studio's "About page" document (see lib/blog.ts → getAbout). */
export default async function AboutPage() {
  const [about, topics] = await Promise.all([getAbout(), getTopics()]);
  const links =
    about.links ??
    socials
      .filter((s) => s.href.startsWith("http") || s.href.startsWith("mailto:"))
      .map((s) => ({ label: s.label, href: s.href, icon: s.icon }));

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-36 sm:px-6 sm:pt-44">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">About the {blog.name}</p>
      <h1 className="mt-5 font-serif text-h2 tracking-tight">
        <Heading text={about.heading} highlight={about.highlight} />
      </h1>
      {about.subtitle && <p className="mt-6 font-reading text-lead text-muted-foreground">{about.subtitle}</p>}

      <div className="prose-notebook mt-14">
        {about.sections.map((s, i) => (
          <section key={`${s.title}-${i}`} className="[&+section]:mt-12">
            <h2>{s.title}</h2>
            <PostBody value={s.body} />
          </section>
        ))}

        <section className="mt-12">
          <h2>{about.topicsTitle}</h2>
          <ul className="mt-4">
            {topics.map((t) => (
              <li key={t.slug}>
                <Link href={`${blog.path}/topics/${t.slug}`}>{t.name}</Link>: {t.blurb.charAt(0).toLowerCase() + t.blurb.slice(1)}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-16 rounded-lg border border-border bg-card/70 p-6 sm:p-8">
        <p className="font-serif text-2xl">{about.contactTitle}</p>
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
      </div>
    </div>
  );
}
