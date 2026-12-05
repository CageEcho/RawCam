import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = "/opt/cursor/artifacts/assets";
const outDir = path.join(root, "public/fixtures");

const files = [
  ["rabbit-packshot.jpg", "plush-us/product.jpg"],
  ["rabbit-angle.jpg", "plush-us/product-angle.jpg"],
  ["rabbit-fail.jpg", "plush-us/fidelity-fail.jpg"],
  ["us-with-1.jpg", "plush-us/with-1.jpg"],
  ["us-with-2.jpg", "plush-us/with-2.jpg"],
  ["us-with-3.jpg", "plush-us/with-3.jpg"],
  ["us-with-4.jpg", "plush-us/with-4.jpg"],
  ["us-without-1.jpg", "plush-us/without-1.jpg"],
  ["us-without-2.jpg", "plush-us/without-2.jpg"],
  ["fox-packshot.jpg", "plush-jp/product.jpg"],
  ["jp-with-1.jpg", "plush-jp/with-1.jpg"],
  ["jp-with-3.jpg", "plush-jp/with-3.jpg"],
  ["jp-with-4.jpg", "plush-jp/with-4.jpg"],
  ["jp-without-1.jpg", "plush-jp/without-1.jpg"],
  ["sand-packshot.jpg", "plush-me/product.jpg"],
  ["me-with-1.jpg", "plush-me/with-1.jpg"],
  ["me-with-2.jpg", "plush-me/with-2.jpg"],
  ["me-with-3.jpg", "plush-me/with-3.jpg"],
  ["me-with-4.jpg", "plush-me/with-4.jpg"],
  ["me-without-1.jpg", "plush-me/without-1.jpg"],
  ["me-blocked-3.jpg", "plush-me/blocked.jpg"],
  ["yard-1.jpg", "plush-yard/result-1.jpg"],
  ["yard-2.jpg", "plush-yard/result-2.jpg"],
];

for (const [src, dest] of files) {
  const target = path.join(outDir, dest);
  await mkdir(path.dirname(target), { recursive: true });
  await sharp(path.join(srcDir, src))
    .rotate()
    .resize({ width: 1400, height: 1860, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(target);
  console.log(dest);
}
