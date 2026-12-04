// Derives the small JPEG used by src/app/opengraph-image.tsx from the hero cut-out: a square
// crop around the face, laid over the same lavender-to-blush sky as the hero window.
// The OG renderer (Satori) cannot read WebP, so it gets its own copy; the original is untouched.
// Run: npm run og:portrait
import sharp from "sharp";

const SOURCE = "public/images/yuriku/peace-hand-on-hip-cutout.webp";
const OUTPUT = "public/images/yuriku/portrait-og.jpg";
const SIZE = 480;

// Crop, as fractions of the source: centred on the face, with the peace sign in frame.
const CENTER_X = 0.54;
const TOP = 0.06;
const SIDE = 0.62; // of the width

const { width, height } = await sharp(SOURCE).metadata();
const side = Math.round(width * SIDE);
const left = Math.max(0, Math.min(width - side, Math.round(width * CENTER_X - side / 2)));
const top = Math.max(0, Math.min(height - side, Math.round(height * TOP)));

const figure = await sharp(SOURCE)
  .extract({ left, top, width: side, height: side })
  .resize(SIZE, SIZE)
  .toBuffer();

const sky = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cfc0ea"/>
        <stop offset="0.55" stop-color="#f3eef7"/>
        <stop offset="1" stop-color="#f8e6ea"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`,
);

await sharp(sky)
  .composite([{ input: figure }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(OUTPUT);

console.log(`wrote ${OUTPUT} (${SIZE}x${SIZE}, crop ${side}px at ${left},${top})`);
