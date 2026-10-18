// Shrinks public/media for deployment: fits each WebP inside 1920x1600 (landscape heroes keep
// full width, tall portraits drop to 1600px) and re-encodes at q75. A file is only replaced when
// the result is at least 5% smaller, so the script is safe to re-run. Updates content/images.json.
// Usage: node scripts/optimize-images.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = "public/media";
const MAX_W = 1920;
const MAX_H = 1600;
const QUALITY = 75;

const files = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".webp")) files.push(p);
  }
})(ROOT);

const imagesPath = "content/images.json";
const images = JSON.parse(fs.readFileSync(imagesPath, "utf8"));

let before = 0;
let after = 0;
let replaced = 0;
for (const file of files) {
  const buf = fs.readFileSync(file);
  before += buf.length;
  const { data, info } = await sharp(buf)
    .resize({ width: MAX_W, height: MAX_H, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 })
    .toBuffer({ resolveWithObject: true });
  if (data.length < buf.length * 0.95) {
    fs.writeFileSync(file, data);
    after += data.length;
    replaced++;
    const key = "/" + path.relative("public", file).split(path.sep).join("/");
    if (images[key]) {
      images[key].w = info.width;
      images[key].h = info.height;
    }
  } else {
    after += buf.length;
  }
}

fs.writeFileSync(imagesPath, JSON.stringify(images, null, 1));
const mb = (n) => (n / 1e6).toFixed(1) + " MB";
console.log(`${files.length} images, ${replaced} re-encoded: ${mb(before)} -> ${mb(after)}`);
