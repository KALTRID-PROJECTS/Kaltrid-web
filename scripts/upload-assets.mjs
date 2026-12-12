/**
 * Uploads the site imagery in /assets/cloudinary to Cloudinary using a SIGNED upload.
 * Credentials are read from .env.local on the server/CLI only — never shipped to the browser.
 *
 * Run: npm run upload:assets
 * Each file is uploaded to the public ID `kaltrid/<filename-without-extension>`.
 */
import { readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const key = process.env.CLOUDINARY_API_KEY;
const secret = process.env.CLOUDINARY_API_SECRET;

if (!cloud || !key || !secret) {
  console.error(
    "Missing Cloudinary credentials. Set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in .env.local"
  );
  process.exit(1);
}

const dir = path.join(process.cwd(), "assets", "cloudinary");
const files = (await readdir(dir)).filter((f) => /\.(png|jpe?g|webp|avif|svg)$/i.test(f));

for (const file of files) {
  const publicId = `kaltrid/${path.parse(file).name}`;
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { overwrite: "true", public_id: publicId, timestamp: String(timestamp) };
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  const signature = createHash("sha1").update(toSign + secret).digest("hex");

  const form = new FormData();
  form.append("file", new Blob([await readFile(path.join(dir, file))]), file);
  for (const [k, v] of Object.entries(params)) form.append(k, v);
  form.append("api_key", key);
  form.append("signature", signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: form });
  const json = await res.json();
  if (!res.ok) {
    console.error(`✗ ${file}:`, json?.error?.message || res.statusText);
    process.exitCode = 1;
  } else {
    console.log(`✓ ${file} → ${json.public_id} (${json.width}×${json.height})`);
  }
}
