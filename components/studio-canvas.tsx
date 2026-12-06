import { BookOpen } from "lucide-react";
import type { CSSProperties } from "react";
import type { PipelineUpdate } from "@/lib/pipeline";
import type { StudioCaseConfig } from "@/lib/types";
import { Compare } from "./compare";
import { KnowledgeGap } from "./knowledge-gap";
import { StudioHotspots } from "./studio-hotspots";
import { StudioProgress } from "./studio-progress";

const comparisonAspect = 1.44;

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
    <main
      className="studio-canvas"
      aria-labelledby="studio-case-title"
      style={{ "--comparison-aspect": comparisonAspect } as CSSProperties}
    >
      <header className="studio-canvas-heading">
        <h1 id="studio-case-title">{fixture.tabLabel} <span lang="en">({fixture.titleEn})</span></h1>
        {photo && (
          <span className="studio-profile-badge" title="知乎来源">
            <BookOpen size={14} aria-hidden="true" /> {photo.sources.length} 条出处
          </span>
        )}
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
                aspect={comparisonAspect}
                leftLabel="Before"
                rightLabel="After"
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
              <label htmlFor="studio-roughness">粗糙度</label>
              <output htmlFor="studio-roughness">{roughness}%</output>
              <input
                id="studio-roughness"
                type="range"
                min={0}
                max={100}
                value={roughness}
                style={{ "--roughness": `${roughness}%` } as CSSProperties}
                onChange={(event) => onRoughness(event.currentTarget.valueAsNumber)}
              />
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
