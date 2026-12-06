"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { PostRow } from "@/components/blog/PostList";
import { blog } from "@/lib/blog-config";

type IndexPost = { slug: string; title: string; description: string; date: string; topics: string[]; format?: string; readingMinutes: number };

/**
 * The three newest blog posts on the home page. Fetched in the browser so the
 * portfolio stays static while posts publish live from Sanity. Hidden until there is one.
 */
export default function LatestWriting() {
  const [posts, setPosts] = useState<IndexPost[]>([]);

  useEffect(() => {
    let alive = true;
    fetch("/api/blog-index")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: IndexPost[]) => alive && setPosts(data.slice(0, 3)))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (posts.length === 0) return null;
  return (
    <section id="writing" aria-labelledby="writing-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        id="writing-title"
        index="07"
        eyebrow="Writing"
        title={
          <>
            Notes from <em className="text-accent-text">beyond</em> the code.
          </>
        }
        intro="I also keep a notebook: technology and building, business, faith, history and society, and things I'm learning along the way."
      />
      <ol className="divide-y divide-border border-y border-border">
        {posts.map((p) => (
          <li key={p.slug}>
            <PostRow post={p} />
          </li>
        ))}
      </ol>
      <Link href={blog.path} className="mt-8 inline-flex items-center gap-2 text-sm text-foreground">
        <span className="link-draw pb-0.5">Read the {blog.name}</span>
        <ArrowRight className="h-4 w-4 text-accent-text" aria-hidden="true" />
      </Link>
    </section>
  );
}
