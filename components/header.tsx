import { Upload } from "lucide-react";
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
          <span className="studio-brand-symbol" aria-hidden="true" />
          <strong>RawCam 粗糙相机</strong>
        </div>
        <nav className="studio-scripts" aria-label="路演剧本">
          {Object.values(STUDIO_CASES).map((item) => (
            <button key={item.id} type="button" aria-pressed={item.id === activeCase} onClick={() => onCase(item.id)}>
              {item.tabLabel}
            </button>
          ))}
        </nav>
        <button className="studio-button studio-button-primary studio-export" type="button" onClick={onExport} disabled={exportDisabled} title="打包导出素材">
          <Upload aria-hidden="true" size={16} />
          {exporting ? "正在打包…" : "Export"}
        </button>
      </div>
    </header>
  );
}
