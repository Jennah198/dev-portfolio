import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { PostList } from "@/components/blog/PostList";
import { blog, getPosts } from "@/lib/blog";

/** The three newest blog posts on the home page; hidden until something is published. */
export default function LatestWriting() {
  const posts = getPosts().slice(0, 3);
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
      <PostList posts={posts} />
      <Link href={blog.path} className="mt-8 inline-flex items-center gap-2 text-sm text-foreground">
        <span className="link-draw pb-0.5">Read the {blog.name}</span>
        <ArrowRight className="h-4 w-4 text-accent-text" aria-hidden="true" />
      </Link>
    </section>
  );
}
