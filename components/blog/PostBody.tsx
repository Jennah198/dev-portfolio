import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { highlight } from "sugar-high";
import type { ReactNode } from "react";
import { imageUrl, type PortableBody, type SanityImage } from "@/lib/blog";
import { headingText, slugify } from "@/lib/slug";

/** Plain text of a heading block, so its id matches the table of contents. */
function blockText(value: { children?: unknown[] }) {
  return (value.children ?? []).map((c) => (c as { text?: string }).text ?? "").join("");
}

function Heading({ as: Tag, value, children }: { as: "h2" | "h3"; value: { children?: unknown[] }; children?: ReactNode }) {
  const id = slugify(headingText(blockText(value)));
  return (
    <Tag id={id}>
      <a href={`#${id}`} className="heading-anchor" aria-label="Link to this section">
        #
      </a>
      {children}
    </Tag>
  );
}

const components: PortableTextComponents = {
  block: {
    h2: ({ value, children }) => <Heading as="h2" value={value}>{children}</Heading>,
    h3: ({ value, children }) => <Heading as="h3" value={value}>{children}</Heading>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "";
      return href.startsWith("/") || href.startsWith("#") ? (
        <Link href={href}>{children}</Link>
      ) : (
        <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
          {children}
        </a>
      );
    },
    code: ({ children }) => <code>{children}</code>,
    "strike-through": ({ children }) => <s>{children}</s>,
  },
  types: {
    image: ({ value }: { value: SanityImage }) => {
      const img = imageUrl(value, 1200);
      if (!img) return null;
      return (
        <figure>
          {/* Sanity's CDN resizes and converts the image, so a plain <img> with srcset is enough. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            srcSet={img.srcSet}
            sizes="(min-width: 768px) 720px, 100vw"
            width={img.width}
            height={img.height}
            alt={value.alt ?? ""}
            loading="lazy"
            decoding="async"
          />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
    callout: ({ value }: { value: { kind?: "note" | "tip" | "unfinished"; title?: string; text?: string } }) => {
      const kind = value.kind ?? "note";
      const label = value.title || { note: "Note", tip: "Tip", unfinished: "Still thinking about this" }[kind];
      return (
        <aside className="callout" data-kind={kind}>
          <p className="callout-title">{label}</p>
          <div className="callout-body">
            {(value.text ?? "").split(/\n{2,}/).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </aside>
      );
    },
    code: ({ value }: { value: { code?: string; filename?: string; language?: string } }) => (
      <figure className="code-block">
        {value.filename && <figcaption className="code-filename">{value.filename}</figcaption>}
        <pre>
          <code dangerouslySetInnerHTML={{ __html: highlight(value.code ?? "") }} />
        </pre>
      </figure>
    ),
  },
};

export function PostBody({ value }: { value: PortableBody }) {
  return <PortableText value={value as never} components={components} />;
}
