// Derives the small JPEG used by src/app/opengraph-image.tsx from the portrait illustration.
// The OG renderer (Satori) cannot read WebP, so it gets its own copy; the original is untouched.
// Run: npm run og:portrait
import sharp from "sharp";

await sharp("public/images/yuriku/portrait.webp")
  .resize(400, 400, { fit: "cover", position: "top" })
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile("public/images/yuriku/portrait-og.jpg");

console.log("wrote public/images/yuriku/portrait-og.jpg");
