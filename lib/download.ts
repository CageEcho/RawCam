import JSZip from "jszip";
import { injectXmp } from "./xmp";
import type { Channel } from "./types";

export const CHANNEL_ASPECT: Record<Channel, number> = {
  tiktok: 9 / 16,
  meta: 4 / 5,
  pinterest: 2 / 3,
};

export const CHANNEL_LABEL: Record<Channel, string> = {
  tiktok: "TikTok 9:16",
  meta: "Meta 4:5",
  pinterest: "Pinterest 2:3",
};

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("图片没有加载出来"));
    image.src = src;
  });
}

function jpegQuality(roughness: number) {
  return Math.max(0.42, 0.9 - (roughness / 100) * 0.46);
}

export async function compressPreview(src: string, roughness: number) {
  const image = await loadImage(src);
  const scale = Math.min(1, 720 / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", jpegQuality(roughness)));
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const frameRatio = width / height;
  let sx = 0;
  let sy = 0;
  let sw = image.naturalWidth;
  let sh = image.naturalHeight;
  if (imageRatio > frameRatio) {
    sw = image.naturalHeight * frameRatio;
    sx = (image.naturalWidth - sw) / 2;
  } else {
    sh = image.naturalWidth / frameRatio;
    sy = (image.naturalHeight - sh) / 2;
  }
  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, width, height);
}

function hash(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export async function renderLabeledJpeg(options: {
  src: string;
  channel: Channel;
  aspect?: number;
  roughness: number;
  description: string;
}) {
  const image = await loadImage(options.src);
  const aspect = options.aspect ?? CHANNEL_ASPECT[options.channel];
  const width = 1080;
  const height = Math.round(width / aspect);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("画布不可用");

  const t = options.roughness / 100;
  if (t > 0) {
    ctx.filter = `blur(${(t * 1.35).toFixed(2)}px) contrast(${(1.04 - t * 0.3).toFixed(3)}) brightness(${(1.03 - t * 0.2).toFixed(3)}) saturate(${(1 - t * 0.42).toFixed(3)}) sepia(${(t * 0.22).toFixed(3)})`;
  }
  drawCover(ctx, image, width, height);
  ctx.filter = "none";

  if (t > 0.04) {
    const pixels = ctx.getImageData(0, 0, width, height);
    const data = pixels.data;
    const strength = t * 36;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (hash(i) - 0.5) * strength;
      data[i] = Math.max(0, Math.min(255, data[i] + noise));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise * 0.94));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise * 0.82 - t * 6));
    }
    ctx.putImageData(pixels, 0, 0);
    const vignette = ctx.createRadialGradient(
      width / 2,
      height / 2,
      width * 0.28,
      width / 2,
      height / 2,
      width * 0.72,
    );
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, `rgba(0,0,0,${(0.5 * t).toFixed(3)})`);
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.fillStyle = "rgba(251,248,243,0.92)";
  ctx.fillRect(20, height - 48, 292, 30);
  ctx.fillStyle = "#1c1915";
  ctx.font = "600 15px sans-serif";
  ctx.fillText("RawCam · AI-generated", 32, height - 28);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (value) => (value ? resolve(value) : reject(new Error("导出失败"))),
      "image/jpeg",
      jpegQuality(options.roughness),
    );
  });
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const tagged = injectXmp(bytes, {
    description: options.description,
    credit: "RawCam Demo · AI-generated · trainedAlgorithmicMedia",
  });
  const copy = new ArrayBuffer(tagged.byteLength);
  new Uint8Array(copy).set(tagged);
  return new Blob([copy], { type: "image/jpeg" });
}

export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export async function downloadBundle(options: {
  images: { name: string; blob: Blob }[];
  caption: string;
  report: string;
  filename: string;
}) {
  const zip = new JSZip();
  const note = [
    "粗糙相机 RawCam 演示导出",
    "这些 JPEG 是预生成演示图，不是相机照片。",
    "已清除拍摄 EXIF（无 GPS、无相机型号）。",
    "已写入 IPTC DigitalSourceType = trainedAlgorithmicMedia。",
    "画面上有 AI-generated 标记。",
    "请不要把它当作买家秀或开箱评价发布。",
    "",
  ].join("\n");
  zip.file("README.txt", note);
  zip.file("caption.txt", options.caption);
  zip.file("culture-report.txt", options.report);
  for (const image of options.images) zip.file(image.name, image.blob);
  const blob = await zip.generateAsync({ type: "blob" });
  saveBlob(blob, options.filename);
}
