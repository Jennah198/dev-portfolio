"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { SocialIcon } from "@/components/icons";

const noop = () => () => {};

/** Copy link, native share where available, and plain share links (no third-party scripts). */
export function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  // False on the server and first paint, so hydration matches; then the real answer.
  const canShare = useSyncExternalStore(noop, () => "share" in navigator, () => false);
  const enc = encodeURIComponent;

  const links = [
    { label: "Share on X", icon: "x" as const, href: `https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}` },
    { label: "Share on LinkedIn", icon: "linkedin" as const, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "Share on Telegram", icon: "telegram" as const, href: `https://t.me/share/url?url=${enc(url)}&text=${enc(title)}` },
  ];

  const button =
    "flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card/60 text-muted-foreground transition-colors hover:border-primary-300 hover:text-foreground";

  return (
    <div className="flex flex-wrap items-center gap-2" data-print-hide>
      <button
        type="button"
        className={`${button} w-auto gap-2 px-3 text-sm`}
        onClick={() =>
          navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }, () => {})
        }
      >
        {copied ? <Check className="h-4 w-4 text-success" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
      </button>
      {links.map((l) => (
        <a key={l.icon} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} className={button}>
          <SocialIcon icon={l.icon} className="h-4 w-4" />
        </a>
      ))}
      {canShare && (
        <button
          type="button"
          aria-label="Share"
          className={button}
          onClick={() => navigator.share({ title, url }).catch(() => {})}
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
