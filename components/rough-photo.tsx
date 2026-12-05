import { cn } from "@/lib/utils";

export function RoughPhoto({
  src,
  alt,
  amount,
  className,
  aspect = 3 / 4,
  fill = false,
}: {
  src: string;
  alt: string;
  amount: number;
  className?: string;
  aspect?: number;
  fill?: boolean;
}) {
  const t = Math.min(100, Math.max(0, amount)) / 100;
  const filter =
    t < 0.01
      ? undefined
      : `blur(${(t * 1.2).toFixed(2)}px) contrast(${(1.05 - t * 0.32).toFixed(3)}) brightness(${(1.04 - t * 0.22).toFixed(3)}) saturate(${(1 - t * 0.46).toFixed(3)}) sepia(${(t * 0.28).toFixed(3)})`;

  return (
    <div
      className={cn("relative overflow-hidden bg-[#221e1a]", className)}
      style={fill ? undefined : { aspectRatio: aspect }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          filter,
          transform: t > 0 ? `scale(${1 + t * 0.05}) rotate(${t * 0.4}deg)` : undefined,
        }}
      />
      {t > 0.02 ? (
        <>
          <div
            className="pointer-events-none absolute inset-0 mix-blend-overlay"
            style={{
              opacity: 0.12 + t * 0.62,
              backgroundImage: "url(/grain.svg)",
              backgroundSize: "160px 160px",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,${(0.58 * t).toFixed(3)}) 100%)`,
            }}
          />
        </>
      ) : null}
      <span className="absolute top-2 left-2 bg-[#fbf8f3]/92 px-1.5 py-0.5 text-[10px] tracking-wide text-[#1c1915]">
        AI 生成
      </span>
    </div>
  );
}
