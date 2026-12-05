"use client";

import { CULTURE_RULES } from "@/lib/rules";
import { MARKET_LABEL } from "@/lib/labels";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

export function RulesDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="sm">
          查看规则引擎
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>文化规则 · 预设</DialogTitle>
        <DialogDescription>
          这些规则写在仓库里，生成时只做查表。没有联网审查。
        </DialogDescription>
        <ul className="mt-4 space-y-3">
          {CULTURE_RULES.map((rule) => (
            <li key={rule.id} className="border border-[#ddd4c6] bg-white p-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs">{rule.id}</span>
                <span className="text-xs text-[#6e675e]">
                  {rule.markets === "all"
                    ? "全部市场"
                    : rule.markets.map((market) => MARKET_LABEL[market]).join("、")}
                  {" · "}
                  {rule.level === "high" ? "高" : rule.level === "medium" ? "中" : "低"}
                </span>
              </div>
              <p className="mt-1 text-sm">{rule.title}</p>
              <p className="mt-1 text-xs leading-5 text-[#6e675e]">触发：{rule.test}</p>
              <p className="text-xs leading-5 text-[#6e675e]">处置：{rule.action}</p>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
