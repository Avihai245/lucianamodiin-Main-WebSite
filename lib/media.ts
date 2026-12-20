import fs from "node:fs";
import path from "node:path";

const PUBLIC = path.join(process.cwd(), "public");

export type Img = {
  src: string;
  thumb: string;
  w: number;
  h: number;
  alt: string;
};

type Manifest = Record<string, { w: number; h: number }>;

function manifest(): Manifest {
  const p = path.join(PUBLIC, "images", "manifest.json");
  if (!fs.existsSync(p)) return {};
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

/** Image by base name (e.g. "home-1"), or null when not added yet. */
export function img(name: string, alt: string): Img | null {
  const m = manifest()[name];
  if (!m) return null;
  return {
    src: `/images/full/${name}.webp`,
    thumb: `/images/thumb/${name}.webp`,
    w: m.w,
    h: m.h,
    alt,
  };
}

// The gallery shows every photo from the restaurant's gallery page.
const DUPLICATES: string[] = [];

export function galleryImages(): Img[] {
  const m = manifest();
  return Object.keys(m)
    .filter((k) => k.startsWith("gallery-") && !DUPLICATES.includes(k))
    .sort()
    .map((k) => ({
      src: `/images/full/${k}.webp`,
      thumb: `/images/thumb/${k}.webp`,
      w: m[k].w,
      h: m[k].h,
      alt: "לוצ'נה מודיעין",
    }));
}

/** Video by public path, only if the file exists. */
export function video(rel: string): string | null {
  return fs.existsSync(path.join(PUBLIC, rel))
    ? "/" + rel.replace(/^\//, "")
    : null;
}

export const REELS = [1, 2, 3, 4, 5, 6].map(
  (n) => `videos/reels/reel-${n}.mp4`,
);

export function reels(): { src: string; poster: string | null }[] {
  return REELS.map((v) => video(v))
    .filter((v): v is string => !!v)
    .map((src) => ({
      src,
      poster: fs.existsSync(path.join(PUBLIC, src.replace(".mp4", ".jpg")))
        ? src.replace(".mp4", ".jpg")
        : null,
    }));
}
