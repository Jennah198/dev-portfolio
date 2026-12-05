"use client";

import { useEffect, useRef } from "react";

/** A 2px rose-to-lilac bar that fills as the article is read. Writes a CSS variable; no re-renders. */
export function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const article = document.getElementById(target);
    if (!article || !bar.current) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = article.getBoundingClientRect();
      const total = height - window.innerHeight;
      const progress = total <= 0 ? 1 : Math.min(1, Math.max(0, -top / total));
      bar.current?.style.setProperty("--progress", String(progress));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [target]);

  return <div ref={bar} className="reading-progress" aria-hidden="true" data-print-hide />;
}
