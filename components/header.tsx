import Link from "next/link";
import type { ChannelKey } from "@/lib/types";
import { ExportMenu } from "./export-menu";

export function Header({
  channels,
  exportDisabled,
  exporting,
  onChannel,
  onExport,
}: {
  channels: readonly ChannelKey[];
  exportDisabled: boolean;
  exporting: boolean;
  onChannel: (channel: ChannelKey) => void;
  onExport: () => void;
}) {
  return (
    <header className="studio-header">
      <div className="studio-header-inner">
        <Link href="/" className="studio-brand">
          <span className="studio-brand-symbol" aria-hidden="true" />
          <strong>RawCam 粗糙相机</strong>
        </Link>
        <nav className="studio-header-nav" aria-label="页面导航">
          <Link href="/">首页</Link>
          <span aria-current="page">工作台</span>
        </nav>
        <ExportMenu
          enabled={channels}
          disabled={exportDisabled}
          exporting={exporting}
          onToggle={onChannel}
          onExport={onExport}
        />
      </div>
    </header>
  );
}
