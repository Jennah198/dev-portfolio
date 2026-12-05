import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { blog } from "@/lib/blog";
import { site, socials } from "@/lib/data";
import { SocialIcon } from "@/components/icons";
import { CopyButton } from "@/components/blog/CopyButton";

export const metadata: Metadata = {
  title: "Subscribe",
  description: "Get new posts from the notebook in your favourite reader.",
  alternates: { canonical: `${blog.path}/subscribe` },
};

export default function SubscribePage() {
  const feed = `${site.url}${blog.path}/rss.xml`;
  const readers = [
    { name: "Feedly", href: `https://feedly.com/i/subscription/feed/${encodeURIComponent(feed)}` },
    { name: "Inoreader", href: `https://www.inoreader.com/?add_feed=${encodeURIComponent(feed)}` },
    { name: "NewsBlur", href: `https://www.newsblur.com/?url=${encodeURIComponent(feed)}` },
  ];
  const follow = socials.filter((s) => ["x", "telegram", "linkedin"].includes(s.icon));

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-36 sm:px-6 sm:pt-44">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">Subscribe</p>
      <h1 className="mt-5 font-serif text-h2 tracking-tight">Never miss a new page.</h1>
      <p className="mt-6 font-reading text-lead text-muted-foreground">
        RSS is a free, private way to follow websites. A reader app collects new posts from the sites you follow in one
        place: no account with me, no email, no algorithm deciding what you see.
      </p>

      <ol className="mt-14 space-y-10">
        <li className="grid gap-4 sm:grid-cols-[3rem_1fr]">
          <span className="font-mono text-xs text-accent-text">01</span>
          <div>
            <h2 className="font-serif text-2xl">Pick a reader</h2>
            <p className="mt-2 text-muted-foreground">One click adds the notebook to any of these free readers:</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {readers.map((r) => (
                <li key={r.name}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card/70 px-4 text-sm text-foreground transition-colors hover:border-primary-300"
                  >
                    Follow on {r.name}
                    <ArrowUpRight className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </li>
        <li className="grid gap-4 sm:grid-cols-[3rem_1fr]">
          <span className="font-mono text-xs text-accent-text">02</span>
          <div>
            <h2 className="font-serif text-2xl">Or paste the feed address</h2>
            <p className="mt-2 text-muted-foreground">
              Already use a reader (NetNewsWire, Reeder, Thunderbird…)? Copy this address and add it there.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <code className="flex h-10 flex-1 items-center overflow-x-auto whitespace-nowrap rounded-md border border-border bg-surface px-3 font-mono text-sm">
                {feed}
              </code>
              <CopyButton text={feed} label="Copy address" />
            </div>
          </div>
        </li>
        <li className="grid gap-4 sm:grid-cols-[3rem_1fr]">
          <span className="font-mono text-xs text-accent-text">03</span>
          <div>
            <h2 className="font-serif text-2xl">Prefer social media?</h2>
            <p className="mt-2 text-muted-foreground">I share new posts here too:</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {follow.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card/70 px-4 text-sm text-foreground transition-colors hover:border-primary-300"
                  >
                    <SocialIcon icon={s.icon} className="h-4 w-4" /> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ol>
    </div>
  );
}
