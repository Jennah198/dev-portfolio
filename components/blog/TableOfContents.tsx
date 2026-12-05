"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/blog";
import { cn } from "@/lib/utils";

/** Section links with the current one highlighted. Sticky in the margin on wide screens. */
export function TableOfContents({ headings, className }: { headings: Heading[]; className?: string }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -75% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav aria-label="On this page" className={className} data-print-hide>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">On this page</p>
      <ol className="mt-4 space-y-2 border-l border-border text-sm">
        {headings.map((h) => (
          <li key={h.id} className={h.depth === 3 ? "pl-7" : "pl-4"}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-0.5 pl-3 leading-snug transition-colors",
                h.depth === 3 ? "-ml-[calc(0.75rem+1px)]" : "-ml-[calc(1rem+1px)]",
                active === h.id
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
