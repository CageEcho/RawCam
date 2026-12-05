import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = "/opt/cursor/artifacts/assets";
const outDir = path.join(root, "public/fixtures");

const files = [
  ["maidao-packshot.jpg", "us-bedroom/product.jpg"],
  ["maidao-angle.jpg", "us-bedroom/product-angle.jpg"],
  ["us-polished.jpg", "us-bedroom/polished.jpg"],
  ["us-result-1.jpg", "us-bedroom/result-1.jpg"],
  ["us-result-2.jpg", "us-bedroom/result-2.jpg"],
  ["us-result-3.jpg", "us-bedroom/result-3.jpg"],
  ["us-result-4.jpg", "us-bedroom/result-4.jpg"],
  ["us-ref-1.jpg", "us-bedroom/ref-1.jpg"],
  ["us-ref-2.jpg", "us-bedroom/ref-2.jpg"],
  ["us-ref-3.jpg", "us-bedroom/ref-3.jpg"],
  ["us-ref-4.jpg", "us-bedroom/ref-4.jpg"],
  ["kamiori-packshot.jpg", "jp-desk/product.jpg"],
  ["kamiori-angle.jpg", "jp-desk/product-angle.jpg"],
  ["jp-polished.jpg", "jp-desk/polished.jpg"],
  ["jp-result-1.jpg", "jp-desk/result-1.jpg"],
  ["jp-result-2.jpg", "jp-desk/result-2.jpg"],
  ["jp-result-3.jpg", "jp-desk/result-3.jpg"],
  ["jp-result-4.jpg", "jp-desk/result-4.jpg"],
  ["jp-ref-1.jpg", "jp-desk/ref-1.jpg"],
  ["jp-ref-2.jpg", "jp-desk/ref-2.jpg"],
  ["jp-ref-3.jpg", "jp-desk/ref-3.jpg"],
  ["jp-ref-4.jpg", "jp-desk/ref-4.jpg"],
  ["mupan-packshot.jpg", "me-living/product.jpg"],
  ["mupan-angle.jpg", "me-living/product-angle.jpg"],
  ["me-polished.jpg", "me-living/polished.jpg"],
  ["me-result-1.jpg", "me-living/result-1.jpg"],
  ["me-result-2.jpg", "me-living/result-2.jpg"],
  ["me-result-3.jpg", "me-living/result-3.jpg"],
  ["me-result-4.jpg", "me-living/result-4.jpg"],
  ["me-ref-1.jpg", "me-living/ref-1.jpg"],
  ["me-ref-2.jpg", "me-living/ref-2.jpg"],
  ["me-ref-3.jpg", "me-living/ref-3.jpg"],
  ["me-ref-4.jpg", "me-living/ref-4.jpg"],
  ["me-blocked-2.jpg", "me-living/blocked.jpg"],
  ["own-room.jpg", "own-room/room.jpg"],
  ["own-result-1.jpg", "own-room/result-1.jpg"],
  ["own-result-2.jpg", "own-room/result-2.jpg"],
  ["own-result-3.jpg", "own-room/result-3.jpg"],
  ["own-result-4.jpg", "own-room/result-4.jpg"],
  ["us-polished.jpg", "own-room/polished.jpg"],
  ["porch-result-1.jpg", "us-porch/result-1.jpg"],
  ["porch-result-2.jpg", "us-porch/result-2.jpg"],
  ["porch-result-3.jpg", "us-porch/result-3.jpg"],
  ["porch-result-4.jpg", "us-porch/result-4.jpg"],
  ["porch-ref-1.jpg", "us-porch/ref-1.jpg"],
  ["porch-ref-2.jpg", "us-porch/ref-2.jpg"],
  ["porch-polished.jpg", "us-porch/polished.jpg"],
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
