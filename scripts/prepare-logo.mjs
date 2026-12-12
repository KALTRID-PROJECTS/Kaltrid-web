/**
 * Prepares brand assets from the APPROVED master logo artwork.
 *
 * The geometry of the logo is never altered. This script only:
 *   1. removes the white background (luminance → alpha), producing transparent masters,
 *   2. recolours the existing artwork to pure black or pure white (monochrome versions),
 *   3. crops the existing elements (K mark, wordmark) at their original proportions.
 *
 * Output: /brand (root, for designers) and /public/brand (served by the site),
 *         plus app/icon.png, app/apple-icon.png and app/opengraph-image.png.
 *
 * Run: npm run brand:logo
 */
import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const SRC = path.join(root, "KALTRID Technologies Logo.png");
const OUT_DIRS = [path.join(root, "brand"), path.join(root, "public", "brand")];

const { data, info } = await sharp(SRC)
  .flatten({ background: "#ffffff" })
  .greyscale()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width: W, height: H, channels: C } = info;
const g = (x, y) => data[(y * W + x) * C];
const DARK = 140;

// Row profile → bands of artwork
const rowHas = [];
for (let y = 0; y < H; y++) {
  let n = 0;
  for (let x = 0; x < W; x++) if (g(x, y) < DARK) n++;
  rowHas.push(n > 1);
}
const bands = [];
let start = -1;
for (let y = 0; y <= H; y++) {
  const on = y < H && rowHas[y];
  if (on && start < 0) start = y;
  if (!on && start >= 0) {
    if (y - start > 4) bands.push({ y0: start, y1: y - 1 });
    start = -1;
  }
}
// merge bands separated by tiny gaps (e.g. letter counters)
const merged = [];
for (const b of bands) {
  const last = merged[merged.length - 1];
  if (last && b.y0 - last.y1 < 12) last.y1 = b.y1;
  else merged.push({ ...b });
}
for (const b of merged) {
  let x0 = W, x1 = 0;
  for (let y = b.y0; y <= b.y1; y++)
    for (let x = 0; x < W; x++)
      if (g(x, y) < DARK) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
  b.x0 = x0; b.x1 = x1;
}
console.log("Detected bands:", merged);
if (merged.length < 4) throw new Error("Unexpected logo structure — expected 4 bands (mark, KALTRID, TECHNOLOGIES, Calibrated Flow).");

const [mark, word, tech, flow] = merged;
const union = (...bs) => ({
  x0: Math.min(...bs.map((b) => b.x0)),
  x1: Math.max(...bs.map((b) => b.x1)),
  y0: Math.min(...bs.map((b) => b.y0)),
  y1: Math.max(...bs.map((b) => b.y1)),
});

const PAD = 4;
function extract(box, colour) {
  const x0 = Math.max(0, box.x0 - PAD), y0 = Math.max(0, box.y0 - PAD);
  const x1 = Math.min(W - 1, box.x1 + PAD), y1 = Math.min(H - 1, box.y1 + PAD);
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  const out = Buffer.alloc(w * h * 4);
  const c = colour === "white" ? 255 : 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const v = g(x0 + x, y0 + y);
      // luminance → alpha with soft anti-aliased edge
      const a = Math.max(0, Math.min(255, Math.round(((238 - v) / (238 - 24)) * 255)));
      const i = (y * w + x) * 4;
      out[i] = c; out[i + 1] = c; out[i + 2] = c; out[i + 3] = a;
    }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png({ compressionLevel: 9 });
}

const variants = {
  "kaltrid-logo": union(mark, word, tech, flow),
  "kaltrid-mark": mark,
  "kaltrid-wordmark": union(word, tech),
  "kaltrid-signature": flow,
};

for (const dir of OUT_DIRS) await mkdir(dir, { recursive: true });

for (const [name, box] of Object.entries(variants)) {
  for (const colour of ["black", "white"]) {
    const buf = await extract(box, colour).toBuffer();
    for (const dir of OUT_DIRS) await sharp(buf).toFile(path.join(dir, `${name}-${colour}.png`));
  }
}
await copyFile(SRC, path.join(root, "brand", "kaltrid-logo-original.png"));

// App icons: white mark centred on obsidian
const markWhite = await extract(mark, "white").toBuffer();
async function icon(size, file, ratio = 0.62) {
  const inner = await sharp(markWhite)
    .resize({ width: Math.round(size * ratio), height: Math.round(size * ratio), fit: "inside" })
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#000000" } })
    .composite([{ input: inner, gravity: "center" }])
    .png()
    .toFile(file);
}
await icon(512, path.join(root, "app", "icon.png"));
await icon(180, path.join(root, "app", "apple-icon.png"));

// Open Graph image: full white logo centred on black with a soft silver glow
const logoWhite = await extract(variants["kaltrid-logo"], "white").toBuffer();
const logoSized = await sharp(logoWhite).resize({ height: 400, fit: "inside" }).toBuffer();
const glow = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="g" cx="50%" cy="38%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="#000"/><rect width="1200" height="630" fill="url(#g)"/><line x1="0" y1="629.5" x2="1200" y2="629.5" stroke="#fff" stroke-opacity="0.15"/></svg>`
);
await sharp(glow)
  .composite([{ input: logoSized, gravity: "center" }])
  .png()
  .toFile(path.join(root, "app", "opengraph-image.png"));

console.log("Brand assets written to /brand, /public/brand and /app.");
