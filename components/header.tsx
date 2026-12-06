import { Download, ScanLine } from "lucide-react";
import { STUDIO_CASES } from "@/lib/cases";
import type { StudioCaseId } from "@/lib/types";

export function Header({
  activeCase,
  exportDisabled,
  exporting,
  onCase,
  onExport,
}: {
  activeCase: StudioCaseId;
  exportDisabled: boolean;
  exporting: boolean;
  onCase: (id: StudioCaseId) => void;
  onExport: () => void;
}) {
  return (
    <header className="studio-header">
      <div className="studio-header-inner">
        <div className="studio-brand">
          <span className="studio-brand-symbol" aria-hidden="true"><ScanLine size={19} strokeWidth={2.4} /></span>
          <span><strong>RawCam</strong> <span className="studio-brand-name">粗糙相机</span></span>
        </div>
        <nav className="studio-scripts" aria-label="路演剧本">
          {Object.values(STUDIO_CASES).map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === activeCase} onClick={() => onCase(item.id)}>
              {item.tabLabel}
            </button>
          ))}
        </nav>
        <button className="studio-button studio-button-primary studio-export" type="button" onClick={onExport} disabled={exportDisabled}>
          <Download aria-hidden="true" size={15} />
          {exporting ? "正在打包…" : "Export（打包导出）"}
        </button>
      </div>
    </header>
  );
}
