// Converts source images in media-src/ to web sizes in public/images and writes manifest.json.
// Usage: node scripts/optimize-images.mjs [srcDir]
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const src = process.argv[2] || "media-src";
const out = "public/images";
fs.mkdirSync(path.join(out, "full"), { recursive: true });
fs.mkdirSync(path.join(out, "thumb"), { recursive: true });

const manifestPath = path.join(out, "manifest.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};

for (const f of fs.readdirSync(src).sort()) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(f)) continue;
  const name = f.replace(/\.[^.]+$/, "");
  const input = sharp(path.join(src, f)).rotate();
  const meta = await input.metadata();
  const full = await input.clone().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(out, "full", name + ".webp"));
  await input.clone().resize({ width: 760, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(out, "thumb", name + ".webp"));
  manifest[name] = { w: full.width, h: full.height };
  console.log(name, meta.width + "x" + meta.height, "->", full.width + "x" + full.height);
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1));
