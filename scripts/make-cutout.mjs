// Makes a transparent cut-out of an illustration drawn on a plain white background.
// The original file is never modified; the result is written next to it as *-cutout.webp.
//
//   npm run cutout -- public/images/yuriku/peace-hand-on-hip.webp
//
// How: the white background connected to the image border is flood-filled (line art stops it,
// so white clothing inside outlines is kept). Pixels in a thin band along that edge are
// "un-mixed" from white (colour-to-alpha), which removes the light halo on dark backdrops.
import sharp from "sharp";

const input = process.argv[2];
if (!input) {
  console.error("usage: node scripts/make-cutout.mjs <image>");
  process.exit(1);
}
const output = input.replace(/\.(webp|png|jpe?g)$/i, "-cutout.webp");

const WHITE = 236; // a pixel counts as background if all channels are at least this light…
const NEUTRAL = 18; // …and it is close to grey (max - min channel)
const BAND = 2; // width in px of the soft edge band

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const px = (i) => [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
const isBg = (i) => {
  const [r, g, b] = px(i);
  return Math.min(r, g, b) >= WHITE && Math.max(r, g, b) - Math.min(r, g, b) <= NEUTRAL;
};

// 1. flood fill from every border pixel
const bg = new Uint8Array(w * h);
const queue = new Int32Array(w * h);
let head = 0;
let tail = 0;
const push = (i) => {
  if (!bg[i] && isBg(i)) {
    bg[i] = 1;
    queue[tail++] = i;
  }
};
for (let x = 0; x < w; x++) {
  push(x);
  push((h - 1) * w + x);
}
for (let y = 0; y < h; y++) {
  push(y * w);
  push(y * w + w - 1);
}
while (head < tail) {
  const i = queue[head++];
  const x = i % w;
  const y = (i - x) / w;
  if (x > 0) push(i - 1);
  if (x < w - 1) push(i + 1);
  if (y > 0) push(i - w);
  if (y < h - 1) push(i + w);
}

// 2. distance (in px, up to BAND) from the background, for the soft edge
const dist = new Uint8Array(w * h).fill(255);
for (let i = 0; i < w * h; i++) if (bg[i]) dist[i] = 0;
for (let pass = 1; pass <= BAND; pass++) {
  for (let i = 0; i < w * h; i++) {
    if (dist[i] !== 255) continue;
    const x = i % w;
    const near =
      (x > 0 && dist[i - 1] === pass - 1) ||
      (x < w - 1 && dist[i + 1] === pass - 1) ||
      (i >= w && dist[i - w] === pass - 1) ||
      (i < w * (h - 1) && dist[i + w] === pass - 1);
    if (near) dist[i] = pass;
  }
}

// 3. write alpha: 0 for background, colour-to-alpha on the edge band, opaque inside
const out = Buffer.from(data);
for (let i = 0; i < w * h; i++) {
  if (bg[i]) {
    out[i * 4 + 3] = 0;
    continue;
  }
  if (dist[i] > BAND) continue;
  const [r, g, b] = px(i);
  const a = Math.max(255 - r, 255 - g, 255 - b) / 255; // how far from white
  const alpha = Math.min(1, a * 1.15);
  if (alpha <= 0.02) {
    out[i * 4 + 3] = 0;
    continue;
  }
  // un-premultiply against white so the edge keeps the line colour
  for (let c = 0; c < 3; c++) {
    const v = (data[i * 4 + c] - 255 * (1 - alpha)) / alpha;
    out[i * 4 + c] = Math.max(0, Math.min(255, Math.round(v)));
  }
  out[i * 4 + 3] = Math.round(alpha * 255);
}

await sharp(out, { raw: { width: w, height: h, channels: 4 } })
  .webp({ quality: 92, alphaQuality: 100, effort: 6 })
  .toFile(output);
console.log(`wrote ${output} (${w}x${h})`);
