"use client";

import { ChevronsLeftRight } from "lucide-react";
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
  rawPosition,
  polishedPosition,
}: {
  polished: string;
  raw: string;
  amount: number;
  aspect: number;
  leftLabel?: string;
  rightLabel?: string;
  renderAfter?: (split: number) => ReactNode;
  rawPosition?: string;
  polishedPosition?: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="studio-compare" style={{ aspectRatio: aspect }}>
      <RoughPhoto src={raw} alt="粗糙相机实景图" amount={amount} fill position={rawPosition} />
      <div className="compare-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={polished} alt="普通 AI 刻板样板间" style={{ objectPosition: polishedPosition }} />
      </div>
      <div aria-hidden="true" className="compare-divider" style={{ left: `${position}%` }}>
        {position > 17 && position < 83 && (
          <div className="compare-caption">
            <span>{leftLabel}</span><span>{rightLabel}</span>
          </div>
        )}
        <span className="compare-handle"><ChevronsLeftRight size={23} /></span>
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
