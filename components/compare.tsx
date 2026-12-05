"use client";

import { useRef, useState } from "react";
import { RoughPhoto } from "./rough-photo";

export function Compare({
  polished,
  raw,
  amount,
  aspect,
  leftLabel = "无档案",
  rightLabel = "有档案",
}: {
  polished: string;
  raw: string;
  amount: number;
  aspect: number;
  leftLabel?: string;
  rightLabel?: string;
}) {
  const [pos, setPos] = useState(58);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function move(clientX: number) {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    const next = ((clientX - bounds.left) / bounds.width) * 100;
    setPos(Math.min(92, Math.max(8, next)));
  }

  return (
    <div
      ref={ref}
      className="relative cursor-ew-resize overflow-hidden bg-[#221e1a] select-none"
      style={{ aspectRatio: aspect }}
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        move(event.clientX);
      }}
      onPointerMove={(event) => {
        if (dragging.current) move(event.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
    >
      <RoughPhoto src={raw} alt="粗糙成片" amount={amount} fill className="absolute inset-0" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={polished} alt="精修对照" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }} />
      <div
        className="absolute top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#1c1915]/80"
        style={{ left: `${pos}%` }}
      />
      <span className="absolute bottom-3 left-3 bg-[#fbf8f3]/92 px-2 py-1 text-xs">{leftLabel}</span>
      <span className="absolute right-3 bottom-3 bg-[#1c1915]/80 px-2 py-1 text-xs text-[#fbf8f3]">
        {rightLabel} {amount}
      </span>
    </div>
  );
}
