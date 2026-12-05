import type { Metadata } from "next";
import Link from "next/link";
import { blog, topics } from "@/lib/blog";
import { isTodo, site, socials } from "@/lib/data";
import { TodoNote, showTodos } from "@/components/TodoNote";
import { SocialIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description: `Why ${site.name} keeps a notebook, and what you'll find in it.`,
  alternates: { canonical: `${blog.path}/about` },
};

/**
 * Written in Nezira's voice. Lines starting with TODO(nezira) are prompts for her
 * own words: visible in `npm run dev`, hidden in production.
 */
const chapters: { title: string; paragraphs: string[] }[] = [
  {
    title: "Who I am",
    paragraphs: [
      "I'm Nezira, a Software Engineering student, product builder, and an endlessly curious person based in Addis Ababa, Ethiopia.",
      "I enjoy building things, exploring ideas, asking questions, and occasionally going down research rabbit holes I never planned to enter. My interests stretch across technology, entrepreneurship, business, history, philosophy, human behaviour, and faith. I find it fascinating how seemingly unrelated things connect and how much there is to understand about the world.",
      "I'm someone who likes doing hard things, figuring things out along the way, and learning through experience. I have more ideas than I can probably keep up with, more interests than I can fit into a single introduction, and a genuine appreciation for people who think deeply and see the world differently.",
      "I'm still figuring out many things, and I think that's part of the fun.",
      "This notebook is one way of keeping track of that journey.",
    ],
  },
  {
    title: "Why I started writing",
    paragraphs: ["TODO(nezira): what made you start this notebook?"],
  },
  {
    title: "What to expect",
    paragraphs: [
      "This isn't a conventional tech blog. Some posts start with an observation, a question, an experience or a random thought. Some connect ideas from very different places. Some are tutorials, some are opinions, some are reflections, and some are short notes about something I haven't completely figured out yet.",
      "Expect honesty, curiosity, and the occasional joke.",
    ],
  },
  {
    title: "Why it matters to me",
    paragraphs: [`${blog.principle}`, "TODO(nezira): why documenting your thoughts and experiences matters to you."],
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-36 sm:px-6 sm:pt-44">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">About the {blog.name}</p>
      <h1 className="mt-5 font-serif text-h2 tracking-tight">
        A notebook that <em className="text-gradient pr-1">grows</em> with me.
      </h1>
      <p className="mt-6 font-reading text-lead text-muted-foreground">{blog.tagline}</p>

      <div className="prose-notebook mt-14">
        {chapters.map((c) => {
          const paragraphs = c.paragraphs.filter((p) => showTodos || !isTodo(p));
          if (paragraphs.length === 0) return null;
          return (
            <section key={c.title} className="[&+section]:mt-12">
              <h2>{c.title}</h2>
              {paragraphs.map((p) =>
                isTodo(p) ? (
                  <p key={p} className="mt-4">
                    <TodoNote text={p} />
                  </p>
                ) : (
                  <p key={p} className="mt-4">{p}</p>
                )
              )}
            </section>
          );
        })}

        <section className="mt-12">
          <h2>What I write about</h2>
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
        <p className="font-serif text-2xl">Say hello</p>
        <p className="mt-2 text-muted-foreground">
          Replies, disagreements and recommendations are all welcome. The quickest way to reach me:
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {socials
            .filter((s) => s.href.startsWith("http") || s.href.startsWith("mailto:"))
            .map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-background/60 px-3 text-sm text-foreground transition-colors hover:border-primary-300"
                >
                  <SocialIcon icon={s.icon} className="h-4 w-4" />
                  {s.label}
                </a>
              </li>
            ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          Looking for my work instead? <Link href="/" className="link-draw pb-0.5 text-foreground">Visit the portfolio</Link>.
        </p>
      </div>
    </div>
  );
}
