"use client";

import { useState } from "react";
import { CASES } from "@/lib/cases";
import { CHANNEL_NAME, MARKET_LABEL, SCENE_LABEL } from "@/lib/labels";
import type { CaseId } from "@/lib/types";
import { Compare } from "./compare";
import { Slider } from "./ui/slider";

const CARDS: { id: CaseId; blurb: string }[] = [
  { id: "us-bedroom", blurb: "夜针兔。无档案是酒店白床，有档案是地毯、百叶窗和壁柜。" },
  { id: "jp-desk", blurb: "素猫。无档案是榻榻米套间，有档案是空出租房和玄关脱鞋。" },
  { id: "me-living", blurb: "沙团。普通公寓、桌灰和小杯咖啡。酒瓶草稿被拦下。" },
  { id: "us-yard", blurb: "同一只兔子在后院烤架旁。摘录写的是后院，不是阳台。" },
];

export function Gallery({
  onUse,
}: {
  onUse: (id: CaseId) => void;
}) {
  const [amount, setAmount] = useState(72);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl">示例图库</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#6e675e]">
            先看精修和粗糙的差别。这些图都已经在仓库里，不需要登录，也不会现画。
          </p>
        </div>
        <div className="w-56">
          <div className="mb-2 flex justify-between text-xs text-[#6e675e]">
            <span>图库粗糙度</span>
            <span className="font-mono">{amount}</span>
          </div>
          <Slider min={0} max={100} step={1} value={[amount]} onValueChange={(value) => setAmount(value[0] ?? 0)} />
        </div>
      </div>
      <div className="grid gap-8">
        {CARDS.map((card) => {
          const fixture = CASES[card.id];
          return (
            <article key={card.id} className="grid gap-4 border border-[#ddd4c6] bg-[#fbf8f3] p-4 lg:grid-cols-[280px_1fr]">
              <div>
                <p className="font-mono text-[11px] text-[#8a5a12]">
                  {MARKET_LABEL[fixture.market]} · {SCENE_LABEL[fixture.scene]} · {CHANNEL_NAME[fixture.channel]}
                </p>
                <h3 className="mt-2 text-xl">{fixture.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6e675e]">{card.blurb}</p>
                <button
                  type="button"
                  onClick={() => onUse(card.id)}
                  className="mt-4 border border-[#1c1915] px-3 py-2 text-sm"
                >
                  用这个案例演示
                </button>
              </div>
              <Compare
                polished={fixture.without[0]?.src ?? fixture.polished}
                raw={fixture.results[0].src}
                amount={amount}
                aspect={4 / 5}
                leftLabel={fixture.without.length > 0 ? "无档案" : "白底"}
                rightLabel="有档案"
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}
