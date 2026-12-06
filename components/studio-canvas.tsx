import { BookOpenCheck, SlidersHorizontal } from "lucide-react";
import type { CSSProperties } from "react";
import type { PipelineUpdate } from "@/lib/pipeline";
import type { StudioCaseConfig } from "@/lib/types";
import { Compare } from "./compare";
import { KnowledgeGap } from "./knowledge-gap";
import { StudioHotspots } from "./studio-hotspots";
import { StudioProgress } from "./studio-progress";

export function StudioCanvas({
  fixture, imageSrc, roughness, progress, onRoughness, onSkip, onToast,
}: {
  fixture: StudioCaseConfig;
  imageSrc?: string;
  roughness: number;
  progress: PipelineUpdate | null;
  onRoughness: (amount: number) => void;
  onSkip: () => void;
  onToast: (message: string, isError?: boolean) => void;
}) {
  const photo = fixture.hasProfile && imageSrc ? fixture : null;

  return (
    <main className="studio-panel studio-canvas" aria-labelledby="studio-case-title">
      <header className="studio-canvas-heading">
        <div>
          <h1 id="studio-case-title">{fixture.tabLabel}</h1>
          <p lang="en">{fixture.titleEn}</p>
        </div>
        {photo ? (
          <span
            className="studio-profile-badge"
            title="来源为项目本地保存的知乎搜索摘要。"
          >
            <BookOpenCheck size={15} aria-hidden="true" /> 已匹配知乎真实档案 · {photo.sources.length} 条出处
          </span>
        ) : <span className="studio-profile-badge studio-profile-missing">待补充实景档案</span>}
      </header>
      {photo && imageSrc ? (
        <>
          <div className="studio-stage" data-case={photo.id}>
            <div className="studio-picture" inert={!!progress}>
              <Compare
                key={photo.id}
                polished={photo.images.aiStereotype}
                raw={imageSrc}
                amount={roughness}
                aspect={1}
                leftLabel="AI 样板间"
                rightLabel="粗糙相机"
                renderAfter={imageSrc === photo.images.base
                  ? (split) => <StudioHotspots hotspots={photo.hotspots} split={split} />
                  : undefined}
              />
            </div>
            {progress && (
              <div className="studio-progress-overlay">
                <StudioProgress fixture={photo} update={progress} onSkip={onSkip} />
              </div>
            )}
          </div>
          <div className="studio-canvas-footer">
            <div className="studio-roughness">
              <label htmlFor="studio-roughness">
                <SlidersHorizontal size={17} aria-hidden="true" />
                <span>粗糙度 <small>Roughness</small></span>
              </label>
              <input
                id="studio-roughness"
                type="range"
                min={0}
                max={100}
                value={roughness}
                style={{ "--roughness": `${roughness}%` } as CSSProperties}
                onChange={(event) => onRoughness(event.currentTarget.valueAsNumber)}
              />
              <output htmlFor="studio-roughness">{roughness}%</output>
            </div>
          </div>
        </>
      ) : !fixture.hasProfile && (
        <div className="studio-stage studio-gap-stage">
          <KnowledgeGap waitingSellersCount={fixture.waitingSellersCount} onToast={onToast} />
        </div>
      )}
    </main>
  );
}
