"use client";

import { STEP_ORDER } from "@/lib/steps";
import type { StepKey, StepRuntime } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProgressRail({
  steps,
  activeKey,
  focus,
  onFocus,
}: {
  steps: StepRuntime[];
  activeKey: StepKey | null;
  focus: StepKey | null;
  onFocus: (key: StepKey) => void;
}) {
  return (
    <ol className="grid grid-cols-5 gap-2 sm:grid-cols-10">
      {STEP_ORDER.map((spec) => {
        const step = steps.find((item) => item.key === spec.key);
        const status = step?.status ?? "pending";
        const current = activeKey === spec.key || focus === spec.key;
        return (
          <li key={spec.key}>
            <button
              type="button"
              onClick={() => onFocus(spec.key)}
              className={cn(
                "w-full border px-1 py-2 text-left",
                current ? "border-[#8f2d2a] bg-white" : "border-transparent",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[11px]",
                  status === "done" && "text-[#1d6b4a]",
                  status === "running" && "text-[#8f2d2a]",
                  status === "skipped" && "text-[#8a5a12]",
                  status === "pending" && "text-[#b7aea2]",
                )}
              >
                {String(spec.n).padStart(2, "0")}
              </span>
              <span className="mt-1 block truncate text-[11px] text-[#1c1915]">{spec.title}</span>
              <span className="mt-1 block text-[10px] text-[#6e675e]">
                {status === "done"
                  ? `${((step?.elapsedMs ?? 0) / 1000).toFixed(1)}s`
                  : status === "running"
                    ? "进行中"
                    : status === "skipped"
                      ? "跳过"
                      : "等待"}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
