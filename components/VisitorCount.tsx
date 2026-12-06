"use client";

import { useEffect, useState } from "react";

const SEEN = "nw-visit-counted";

/**
 * "1,234 visits": every visit counts, new and returning visitors alike. A visit is one
 * browsing session (a tab opened on the site), so moving between pages or
 * refreshing doesn't count it again. Stays empty until the number arrives.
 */
export function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let seen = true;
    try {
      seen = sessionStorage.getItem(SEEN) === "1";
    } catch {
      // Storage blocked (private mode etc.): just show the total without counting.
    }
    // Previews on localhost never add to the real total.
    const shouldCount = !seen && process.env.NODE_ENV === "production";
    fetch("/api/visitors", { method: shouldCount ? "POST" : "GET" })
      .then((res) => res.json() as Promise<{ visitors: number | null }>)
      .then(({ visitors }) => {
        if (typeof visitors !== "number") return;
        setCount(visitors);
        if (shouldCount) {
          try {
            sessionStorage.setItem(SEEN, "1");
          } catch {}
        }
      })
      .catch(() => {});
  }, []);

  if (count === null) return null;
  return (
    <span>
      {" · "}
      <span className="tabular-nums text-foreground">{count.toLocaleString("en-US")}</span>{" "}
      {count === 1 ? "visit" : "visits"}
    </span>
  );
}
