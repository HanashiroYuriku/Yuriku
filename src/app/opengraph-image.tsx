import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name.romaji} (${site.name.kanji}) — ${site.hero.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read once at module scope (as in the Next.js docs) so the image is prerendered at build time.
const [mincho, cormorant, inter, portrait] = await Promise.all([
  readFile(join(process.cwd(), "src/assets/og-fonts/NotoSerifJP-Bold-subset.ttf")),
  readFile(join(process.cwd(), "src/assets/og-fonts/CormorantGaramond-MediumItalic-subset.ttf")),
  readFile(join(process.cwd(), "src/assets/og-fonts/Inter-Medium-subset.ttf")),
  readFile(join(process.cwd(), "public/images/yuriku/portrait-og.jpg")),
]);
const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

/** Open Graph card: the dusk sky, the name, and Yuriku in a round moon window. */
export default async function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: "0 80px",
        background:
          "linear-gradient(180deg, #2b2350 0%, #3b306c 40%, #6b5aa8 76%, #b9a6e0 89%, #e9b8c8 96%, #f6d9a8 100%)",
        fontFamily: "Inter",
        color: "#fbf8f0",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 6,
            color: "#f6d9a8",
            textTransform: "uppercase",
          }}
        >
          <span style={{ fontFamily: "Noto Serif JP", marginRight: 18 }}>
            {site.hero.eyebrow.ja}
          </span>
          <span>{site.hero.eyebrow.en}</span>
        </div>
        <div
          style={{
            fontFamily: "Noto Serif JP",
            fontSize: 104,
            letterSpacing: 14,
            marginTop: 24,
            lineHeight: 1,
          }}
        >
          {site.name.kanji}
        </div>
        <div style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 76, marginTop: 14 }}>
          {site.name.romaji}
        </div>
        <div
          style={{ fontSize: 26, marginTop: 22, maxWidth: 560, color: "#fbf8f0", opacity: 0.92 }}
        >
          {site.hero.tagline}
        </div>
      </div>

      <div style={{ display: "flex", position: "relative", width: 400, height: 400 }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 400,
            height: 400,
            borderRadius: 999,
            border: "2px solid rgba(214,178,94,0.7)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img>; next/image does not apply */}
        <img
          src={portraitSrc}
          alt=""
          width={368}
          height={368}
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            borderRadius: 999,
            border: "5px solid #d6b25e",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 4,
            bottom: 8,
            width: 92,
            height: 92,
            background: "#b8283e",
            borderRadius: 10,
            display: "flex",
            padding: 7,
            transform: "rotate(4deg)",
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #fbf8f0",
              borderRadius: 4,
              fontFamily: "Noto Serif JP",
              fontSize: 32,
              lineHeight: 1.05,
              color: "#fbf8f0",
            }}
          >
            <span>花</span>
            <span>城</span>
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Noto Serif JP", data: mincho, weight: 700, style: "normal" },
        { name: "Cormorant", data: cormorant, weight: 500, style: "italic" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
      ],
    },
  );
}
