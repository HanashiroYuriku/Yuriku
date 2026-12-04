// Builds a tiny Noto Serif JP subset containing only the Japanese characters this site uses.
// The full font is served by Google in ~120 unicode-range slices per weight; the CSS for those
// alone is ~70 KB and render-blocking, while the site needs a few dozen glyphs.
//
// Run after adding new kanji/kana to the content or components:  npm run fonts:jp
// Characters not in the subset still render, in the visitor's system Mincho font.
import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = "src";
const OUT = "src/assets/fonts";
const WEIGHTS = [500, 700];
// Hiragana, katakana, CJK punctuation, CJK ideographs, full-width forms
const JP = /[　-〿぀-ゟ゠-ヿ一-鿿＀-￯]/gu;

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|css)$/.test(p) ? [p] : [];
  });
}

const chars = new Set();
for (const f of files(ROOT)) for (const c of readFileSync(f, "utf8").match(JP) ?? []) chars.add(c);
const text = [...chars].sort().join("");
console.log(`${chars.size} characters: ${text}`);

mkdirSync(OUT, { recursive: true });
// A modern browser UA makes Google serve WOFF2.
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

for (const weight of WEIGHTS) {
  const url = `https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@${weight}&text=${encodeURIComponent(text)}`;
  for (let attempt = 1; ; attempt++) {
    try {
      const css = await (
        await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20000) })
      ).text();
      const src = css.match(/src: url\((.+?)\)/)?.[1];
      if (!src) throw new Error(`unexpected CSS: ${css.slice(0, 120)}`);
      const buf = Buffer.from(
        await (await fetch(src, { signal: AbortSignal.timeout(20000) })).arrayBuffer(),
      );
      const file = `${OUT}/noto-serif-jp-subset-${weight}.woff2`;
      writeFileSync(file, buf);
      console.log(`wrote ${file} (${buf.length} bytes)`);
      break;
    } catch (e) {
      if (attempt >= 5) throw e;
      console.log(`weight ${weight}, attempt ${attempt} failed: ${e.message}; retrying`);
    }
  }
}
