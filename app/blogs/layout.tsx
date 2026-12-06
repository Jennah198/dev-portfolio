import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blog } from "@/lib/blog";
import { site } from "@/lib/data";

// A text serif for long-form reading; headings keep the portfolio's Instrument Serif.
// Posts come from Sanity on each request, so a Publish shows up without a redeploy.
export const dynamic = "force-dynamic";

const reading = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: { default: `${blog.name} — ${site.name}`, template: `%s · ${site.name}'s ${blog.name}` },
  description: blog.tagline,
  alternates: {
    canonical: blog.path,
    types: { "application/rss+xml": [{ url: `${blog.path}/rss.xml`, title: `${site.name}'s ${blog.name}` }] },
  },
  openGraph: { type: "website", siteName: `${site.name}'s ${blog.name}`, url: blog.path },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${reading.variable} blog`}>
      <Navbar home={false} variant="blog" />
      <main id="main" tabIndex={-1} className="outline-none">
        <div id="top" />
        {children}
      </main>
      <Footer rss={`${blog.path}/subscribe`} />
    </div>
  );
}
