"use client";

import { useEffect, useState } from "react";
import { compressPreview } from "@/lib/download";
import { cn } from "@/lib/utils";

function usePreview(src: string, amount: number) {
  const [preview, setPreview] = useState<{ src: string; url: string } | null>(null);
  const compression = Math.round(amount / 5) * 5;

  useEffect(() => {
    if (!compression) return;
    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      void compressPreview(src, compression)
        .then((blob) => {
          if (blob && !cancelled) setPreview({ src, url: URL.createObjectURL(blob) });
        })
        .catch(() => {});
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [src, compression]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview.url);
    };
  }, [preview]);

  return compression && preview?.src === src ? preview.url : src;
}

export function RoughPhoto({
  src,
  alt,
  amount,
  className,
  aspect = 3 / 4,
  fill = false,
  position,
}: {
  src: string;
  alt: string;
  amount: number;
  className?: string;
  aspect?: number;
  fill?: boolean;
  /** CSS object-position for the photo. */
  position?: string;
}) {
  const t = Math.min(100, Math.max(0, amount)) / 100;
  const preview = usePreview(src, amount);
  const filter = t
    ? `blur(${t * 1.2}px) contrast(${1.05 - t * 0.32}) brightness(${1.04 - t * 0.22}) saturate(${1 - t * 0.46}) sepia(${t * 0.28})`
    : undefined;

  return (
    <div className={cn("rough-photo", fill && "rough-photo-fill", className)} style={fill ? undefined : { aspectRatio: aspect }}>
      {/* Local fixture or a browser-created JPEG blob. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={preview} alt={alt} style={{ filter, objectPosition: position }} />
      {t > 0.02 && (
        <>
          <div aria-hidden="true" className="rough-grain" style={{ opacity: 0.12 + t * 0.62 }} />
          <div aria-hidden="true" className="rough-vignette" style={{ opacity: 0.58 * t }} />
        </>
      )}
      <span className="rough-label">AI 生成</span>
    </div>
  );
}
