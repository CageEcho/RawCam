import { Check, ChevronDown, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CHANNEL_NAME } from "@/lib/labels";
import type { ChannelKey } from "@/lib/types";
import { StudioChannelMark } from "./studio-channel-mark";

const channels: { key: ChannelKey; ratio: string }[] = [
  { key: "tiktok", ratio: "9:16" },
  { key: "pinterest", ratio: "2:3" },
  { key: "meta", ratio: "1:1" },
];

export function ExportMenu({
  enabled, disabled, exporting, onToggle, onExport,
}: {
  enabled: readonly ChannelKey[];
  disabled: boolean;
  exporting: boolean;
  onToggle: (channel: ChannelKey) => void;
  onExport: () => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function close(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="studio-export-menu" ref={root}>
      <button
        className="studio-button studio-button-primary studio-export"
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        disabled={exporting}
        onClick={() => setOpen((value) => !value)}
      >
        <Upload aria-hidden="true" size={16} />
        {exporting ? "正在打包…" : "导出"}
        <ChevronDown aria-hidden="true" size={15} />
      </button>
      {open && (
        <div className="studio-export-popover" role="dialog" aria-label="导出设置">
          <p className="studio-export-title">选择投放渠道</p>
          <ul>
            {channels.map(({ key, ratio }) => {
              const checked = enabled.includes(key);
              return (
                <li key={key}>
                  <button type="button" role="checkbox" aria-checked={checked} onClick={() => onToggle(key)}>
                    <span className="studio-export-check" data-checked={checked}>
                      {checked && <Check size={12} aria-hidden="true" />}
                    </span>
                    <StudioChannelMark channel={key} />
                    <span className="studio-export-name">{CHANNEL_NAME[key]}</span>
                    <span className="studio-export-ratio">{ratio}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="studio-export-note">打包所选尺寸的 JPEG、当地语言文案和审核报告，图片带 AI 生成标识。</p>
          <button
            className="studio-button studio-button-primary studio-export-confirm"
            type="button"
            disabled={disabled || enabled.length === 0}
            onClick={() => {
              setOpen(false);
              onExport();
            }}
          >
            {enabled.length === 0 ? "请至少选择一个渠道" : `导出 ${enabled.length} 个渠道`}
          </button>
        </div>
      )}
    </div>
  );
}
