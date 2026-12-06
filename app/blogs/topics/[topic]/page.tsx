import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blog, getPosts, getTopics } from "@/lib/blog";
import { EmptyShelf, PostList } from "@/components/blog/PostList";

export async function generateMetadata({ params }: PageProps<"/blogs/topics/[topic]">): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = (await getTopics()).find((t) => t.slug === slug);
  if (!topic) return {};
  return {
    title: topic.name,
    description: topic.blurb,
    alternates: { canonical: `${blog.path}/topics/${topic.slug}` },
  };
}

export default async function TopicPage({ params }: PageProps<"/blogs/topics/[topic]">) {
  const { topic: slug } = await params;
  const topics = await getTopics();
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) notFound();
  const posts = (await getPosts()).filter((p) => p.topics.includes(topic.slug));
  const others = topics.filter((t) => t.slug !== topic.slug);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-28 pt-36 sm:px-6 sm:pt-44">
      <Link href={`${blog.path}/topics`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All topics
      </Link>
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.25em] text-accent-text">Topic</p>
      <h1 className="mt-5 font-serif text-h2 tracking-tight">{topic.name}</h1>
      <p className="mt-5 max-w-2xl font-reading text-lead text-muted-foreground">{topic.blurb}</p>

      <div className="mt-14">
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <EmptyShelf>Nothing on this shelf yet. It&apos;s on the list.</EmptyShelf>
        )}
      </div>

      <nav aria-label="Other topics" className="mt-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Other shelves</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((t) => (
            <li key={t.slug}>
              <Link
                href={`${blog.path}/topics/${t.slug}`}
                className="inline-flex rounded-full border border-border px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary-300 hover:text-foreground"
              >
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
