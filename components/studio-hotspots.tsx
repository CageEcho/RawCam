import { ArrowUpRight, MapPin, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { visibleStudioHotspots } from "@/lib/cases";
import type { ZhihuHotspot } from "@/lib/types";

export function StudioHotspots({ hotspots, split }: { hotspots: ZhihuHotspot[]; split: number }) {
  const [active, setActive] = useState<{ id: string; pinned: boolean } | null>(null);
  const pendingClose = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const visible = visibleStudioHotspots(hotspots, split);

  useEffect(() => () => clearTimeout(pendingClose.current), []);

  function stopClosing() {
    clearTimeout(pendingClose.current);
  }

  function queueClose() {
    stopClosing();
    pendingClose.current = setTimeout(() => {
      setActive((current) => (current?.pinned ? current : null));
    }, 240);
  }

  return (
    <div className="studio-hotspots" onKeyDown={(event) => { if (event.key === "Escape") setActive(null); }}>
      {visible.map((spot) => {
        const open = active?.id === spot.id;
        const above = spot.y > 50;
        const id = `studio-source-${spot.id}`;
        return (
          <Fragment key={spot.id}>
            <div className="studio-hotspot-dot" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
              <button
                type="button"
                className="studio-hotspot"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                aria-label={`溯源 · ${spot.label}`}
                aria-expanded={open}
                aria-controls={open ? id : undefined}
                onPointerEnter={(event) => {
                  if (event.pointerType === "touch") return;
                  stopClosing();
                  setActive((current) => (current?.pinned ? current : { id: spot.id, pinned: false }));
                }}
                onPointerLeave={queueClose}
                onClick={() => {
                  stopClosing();
                  setActive((current) => (
                    current?.id === spot.id && current.pinned ? null : { id: spot.id, pinned: true }
                  ));
                }}
              >
                <MapPin size={24} aria-hidden="true" />
              </button>
            </div>
            {open && (
              <aside
                id={id}
                className="studio-source"
                aria-label={spot.label}
                style={{
                  left: `clamp(8px, calc(${spot.x}% - 124px), max(8px, calc(100% - 260px)))`,
                  [above ? "bottom" : "top"]: `calc(${above ? 100 - spot.y : spot.y}% + 17px)`,
                }}
                onPointerEnter={stopClosing}
                onPointerLeave={queueClose}
              >
                <div className="studio-source-heading">
                  <strong>{spot.label}</strong>
                  <button type="button" aria-label="关闭出处卡片" onClick={() => setActive(null)}>
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
                <blockquote cite={spot.sourceUrl} title="知乎搜索摘要">{spot.excerpt}</blockquote>
                <a href={spot.sourceUrl} target="_blank" rel="noreferrer">
                  <span>{spot.sourceTitle}</span><ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </aside>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
