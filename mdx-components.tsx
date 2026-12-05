import type { MDXComponents } from "mdx/types";
import { isValidElement, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { headingText, slugify } from "@/lib/slug";

/** Text content of a heading's children, so its id matches the table of contents. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function anchored(Tag: "h2" | "h3") {
  return function Heading({ children }: { children?: ReactNode }) {
    const id = slugify(headingText(textOf(children)));
    return (
      <Tag id={id} className="group">
        <a href={`#${id}`} className="heading-anchor" aria-label={`Link to this section`}>
          #
        </a>
        {children}
      </Tag>
    );
  };
}

/** An aside in the margin of the text: a note, a tip, or a thought still being worked out. */
export function Callout({
  children,
  title,
  kind = "note",
}: {
  children: ReactNode;
  title?: string;
  kind?: "note" | "tip" | "unfinished";
}) {
  const label = title ?? { note: "Note", tip: "Tip", unfinished: "Still thinking about this" }[kind];
  return (
    <aside className="callout not-prose" data-kind={kind}>
      <p className="callout-title">{label}</p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

/** An optimised image with an optional caption. Width and height are the file's pixel size. */
export function Figure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
}) {
  return (
    <figure>
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 720px, 100vw" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

const components: MDXComponents = {
  h2: anchored("h2"),
  h3: anchored("h3"),
  a: ({ href = "", children }) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  // Plain markdown images have no size, so they load lazily as ordinary <img>; use <Figure> for optimised ones.
  // eslint-disable-next-line @next/next/no-img-element
  img: ({ src, alt }) => <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" />,
  Callout,
  Figure,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
