import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { publicEnv } from "@/lib/env";

// Link previews (Open Graph) in the site's own language: Paper, Ink, Figtree 400, a photo on the right.
// Rendered at build time for every known page; Satori reads PNG/JPEG only, so photos go through sharp.

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const PAPER = "#FAFAF7";
const INK = "#111110";
const MUTE = "#67655E";

const font = () => readFile(join(process.cwd(), "assets/fonts/figtree-latin-400.woff"));

/** Shipped images are read from disk; uploads (and anything missing on disk) are fetched. */
async function photo(src: string): Promise<string | null> {
  try {
    let bytes: Buffer;
    if (src.startsWith("/")) {
      bytes = await readFile(join(process.cwd(), "public", src)).catch(async () => {
        const res = await fetch(publicEnv.siteUrl() + src);
        if (!res.ok) throw new Error(String(res.status));
        return Buffer.from(await res.arrayBuffer());
      });
    } else {
      const res = await fetch(src);
      if (!res.ok) return null;
      bytes = Buffer.from(await res.arrayBuffer());
    }
    const jpeg = await sharp(bytes).resize(560, 630, { fit: "cover" }).jpeg({ quality: 84 }).toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}

type Card = {
  /** Lines of the title; each steps further right, like the home statement. */
  lines: string[];
  meta: string;
  image?: string;
  stepped?: boolean;
};

export async function ogImage({ lines, meta, image, stepped }: Card) {
  const [fontData, src] = await Promise.all([font(), image ? photo(image) : Promise.resolve(null)]);
  const longest = Math.max(...lines.map((l) => l.length));
  const size = longest > 13 ? 64 : longest > 10 ? 80 : 96;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: PAPER, color: INK, fontFamily: "Figtree" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: src ? 640 : 1200, padding: "56px 56px 48px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, paddingBottom: 18, borderBottom: `2px solid ${INK}` }}>
            <span>Corbel &amp; Ash</span>
            <span style={{ color: MUTE }}>Concept project</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: size, lineHeight: 0.92, letterSpacing: "-0.045em" }}>
            {lines.map((line, i) => (
              <span key={i} style={{ paddingLeft: stepped ? i * 40 : 0 }}>
                {line}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 22, color: MUTE }}>
            <span style={{ color: INK }}>{meta}</span>
            <span>Fictional studio, sample data.</span>
            <span>Images are AI-generated.</span>
          </div>
        </div>
        {src && <img src={src} width={560} height={630} alt="" style={{ objectFit: "cover" }} />}
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Figtree", data: fontData, weight: 400, style: "normal" }] },
  );
}

/** Breaks a title into lines of at most `max` characters, at spaces. */
export function titleLines(title: string, max = 14): string[] {
  const out: string[] = [];
  for (const word of title.split(" ")) {
    const last = out.at(-1);
    if (last && (last + " " + word).length <= max) out[out.length - 1] = last + " " + word;
    else out.push(word);
  }
  return out;
}
