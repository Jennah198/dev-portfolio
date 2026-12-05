"use client";

import { useRouter } from "next/navigation";
import { Shuffle } from "lucide-react";
import { blog } from "@/lib/blog-config";

/** "Surprise me": opens a random post, never the one you're on. */
export function RandomPost({ slugs, current, className }: { slugs: string[]; current?: string; className?: string }) {
  const router = useRouter();
  const pool = slugs.filter((s) => s !== current);
  if (pool.length === 0) return null;
  return (
    <button
      type="button"
      onClick={() => router.push(`${blog.path}/${pool[Math.floor(Math.random() * pool.length)]}`)}
      className={
        className ??
        "inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card/60 px-4 text-sm text-foreground transition-colors hover:border-primary-300"
      }
    >
      <Shuffle className="h-4 w-4 text-accent-text" aria-hidden="true" />
      Surprise me
    </button>
  );
}
