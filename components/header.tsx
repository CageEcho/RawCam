"use client";

import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export type DemoUser = { name: string; handle: string };

export function Header({
  tab,
  onTab,
  user,
  onLogin,
}: {
  tab: "work" | "gallery";
  onTab: (tab: "work" | "gallery") => void;
  user: DemoUser | null;
  onLogin: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#ddd4c6] bg-[#efe8dc]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex size-9 items-center justify-center bg-[#8f2d2a] text-sm text-[#f6f1e8]">
            粗
          </div>
          <div className="whitespace-nowrap">
            <div className="text-lg leading-none tracking-wide">粗糙相机</div>
            <div className="mt-1 hidden font-mono text-[10px] tracking-[0.22em] text-[#6e675e] sm:block">
              RAWCAM
            </div>
          </div>
        </div>
        <nav className="flex shrink-0 gap-1">
          {(
            [
              ["work", "工作台"],
              ["gallery", "示例图库"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onTab(id)}
              className={
                tab === id
                  ? "border-b-2 border-[#8f2d2a] px-3 py-2 text-sm whitespace-nowrap"
                  : "px-3 py-2 text-sm whitespace-nowrap text-[#6e675e]"
              }
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Badge tone="seal" className="whitespace-nowrap">
            演示模式
          </Badge>
          {user ? (
            <span className="text-sm whitespace-nowrap">
              {user.name}
              <span className="text-[#6e675e]"> · {user.handle}</span>
            </span>
          ) : (
            <Button type="button" size="sm" variant="dark" className="whitespace-nowrap" onClick={onLogin}>
              使用演示账号进入
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
