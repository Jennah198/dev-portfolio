/**
 * The visit counter in the footer. The total lives in Sanity as the document
 * "siteStats" (field `visitors`).
 *   GET  → the current total.
 *   POST → add one visit and return the new total. The browser calls this once
 *          per visit (see components/VisitorCount.tsx).
 * Writing needs SANITY_WRITE_TOKEN, a server-only secret set on Cloudflare.
 */
import { sanity } from "@/lib/blog-config";

export const dynamic = "force-dynamic";

const ID = "siteStats";
const base = `https://${sanity.projectId}.api.sanity.io/v${sanity.apiVersion}/data`;

const json = (visitors: number | null, status = 200) =>
  Response.json({ visitors }, { status, headers: { "Cache-Control": "no-store" } });

export async function GET() {
  try {
    const url = new URL(`${base}/query/${sanity.dataset}`.replace(".api.", ".apicdn."));
    url.searchParams.set("query", `*[_id == "${ID}"][0].visitors`);
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return json(null, 502);
    const { result } = (await res.json()) as { result: number | null };
    return json(result ?? 0);
  } catch {
    return json(null, 502);
  }
}

export async function POST(request: Request) {
  // Only count visits made from the site itself, not from other origins.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json(null, 403);

  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) return GET();

  try {
    const res = await fetch(`${base}/mutate/${sanity.dataset}?returnDocuments=true&visibility=sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        mutations: [
          { createIfNotExists: { _id: ID, _type: "siteStats", visitors: 0 } },
          { patch: { id: ID, inc: { visitors: 1 } } },
        ],
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("[visitors] Sanity refused the update", res.status, await res.text());
      return GET();
    }
    const { results } = (await res.json()) as { results: { document?: { _id: string; visitors?: number } }[] };
    const doc = results.map((r) => r.document).find((d) => d?._id === ID);
    return json(doc?.visitors ?? null);
  } catch (error) {
    console.error("[visitors] could not count the visit", error);
    return GET();
  }
}
