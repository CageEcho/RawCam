"use client";

import { ArrowLeftRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { RoughPhoto } from "./rough-photo";

export function Compare({
  polished,
  raw,
  amount,
  aspect,
  leftLabel = "无档案",
  rightLabel = "有档案",
  renderAfter,
}: {
  polished: string;
  raw: string;
  amount: number;
  aspect: number;
  leftLabel?: string;
  rightLabel?: string;
  renderAfter?: (split: number) => ReactNode;
}) {
  const [position, setPosition] = useState(42);

  return (
    <div className="studio-compare" style={{ aspectRatio: aspect }}>
      <RoughPhoto src={raw} alt="粗糙相机实景图" amount={amount} fill />
      <div className="compare-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={polished} alt="普通 AI 刻板样板间" />
        <span aria-hidden="true" className="compare-label compare-label-before">{leftLabel}</span>
      </div>
      <div className="compare-after-label" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <span aria-hidden="true" className="compare-label compare-label-after">{rightLabel}</span>
      </div>
      <div aria-hidden="true" className="compare-divider" style={{ left: `${position}%` }}>
        <span><ArrowLeftRight size={14} /></span>
      </div>
      <input
        type="range"
        className="compare-input"
        aria-label="左右对比普通 AI 样板间与粗糙相机实景图"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
      />
      {renderAfter?.(position)}
    </div>
  );
}
