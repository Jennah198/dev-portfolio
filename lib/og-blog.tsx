import { ImageResponse } from "next/og";
import { serifFonts } from "@/lib/og";
import { site } from "@/lib/data";
import { blog } from "@/lib/blog-config";

export const ogSize = { width: 1200, height: 630 };

/** The portfolio's cream-and-rose share card, laid out as a publication cover. */
export async function blogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  const fontSize = title.length > 70 ? 64 : title.length > 40 ? 80 : 100;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fbf9f6",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(233,30,99,0.14), transparent 40%), radial-gradient(circle at 80% 100%, rgba(180,151,207,0.26), transparent 45%)",
          padding: "68px 80px",
          fontFamily: "Instrument Serif",
          color: "#1d1715",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 10,
              background: "#d4045d",
              color: "#fff",
              fontStyle: "italic",
              fontSize: 30,
            }}
          >
            NW
          </div>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#bb0452", textTransform: "uppercase" }}>
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", fontSize, lineHeight: 1.02, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#6b4a8e" }}>
          <span>{footer}</span>
          <span style={{ fontStyle: "italic" }}>
            {site.name}&apos;s {blog.name}
          </span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await serifFonts() }
  );
}
