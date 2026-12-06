import type { Metadata } from "next";
import { Suspense } from "react";
import { blog, getAllTags, getSummaries } from "@/lib/blog";
import { ArchiveBrowser } from "@/components/blog/ArchiveBrowser";
import { EmptyShelf } from "@/components/blog/PostList";

export const metadata: Metadata = {
  title: "Archive",
  description: "Everything in the notebook: search by idea, filter by topic or tag.",
  alternates: { canonical: `${blog.path}/archive` },
};

export default async function ArchivePage() {
  const [posts, tags] = await Promise.all([getSummaries(), getAllTags()]);
  return (
    <div className="mx-auto max-w-4xl px-4 pb-28 pt-36 sm:px-6 sm:pt-44">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-text">Archive</p>
      <h1 className="mt-5 font-serif text-h2 tracking-tight">Everything, newest first.</h1>
      <p className="mt-5 max-w-2xl font-reading text-lead text-muted-foreground">
        Essays, tutorials, reflections and short notes, all in one place. Search for an idea or narrow it down by topic.
      </p>
      <div className="mt-12">
        {posts.length === 0 ? (
          <EmptyShelf>Nothing published yet. The archive fills up as the notebook does.</EmptyShelf>
        ) : (
          <Suspense>
            <ArchiveBrowser posts={posts} tags={tags} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
