import { BookOpen, ImageOff } from "lucide-react";
import type { CSSProperties } from "react";
import type { PipelineUpdate } from "@/lib/pipeline";
import type { StudioCaseConfig } from "@/lib/types";
import { Compare } from "./compare";
import { KnowledgeGap } from "./knowledge-gap";
import { StudioHotspots } from "./studio-hotspots";
import { StudioProgress } from "./studio-progress";

/** Shots default to portrait phone photos. */
const defaultAspect = 3 / 4;

export function StudioCanvas({
  fixture, title, imageSrc, referenceSrc, referenceGenerated, aspect = defaultAspect, notice, progress, onSkip, onToast,
}: {
  fixture: StudioCaseConfig;
  title: string;
  imageSrc?: string;
  /** The real phone photo the shot was built from. */
  referenceSrc?: string;
  /** The reference scene was generated, not photographed. */
  referenceGenerated?: boolean;
  /** Width / height of the reference photo the shot keeps. */
  aspect?: number;
  /** Shown instead of a shot when the preset has not been produced yet. */
  notice?: { title: string; body: string; image?: string };
  progress: PipelineUpdate | null;
  onSkip: () => void;
  onToast: (message: string, isError?: boolean) => void;
}) {
  const photo = fixture.hasProfile && imageSrc && !notice ? fixture : null;

  return (
    <main
      className="studio-canvas"
      aria-labelledby="studio-case-title"
      style={{ "--comparison-aspect": aspect } as CSSProperties}
    >
      <header className="studio-canvas-heading">
        <h1 id="studio-case-title">{title}</h1>
        {fixture.hasProfile && (
          <span className="studio-profile-badge" title="知乎来源">
            <BookOpen size={14} aria-hidden="true" /> {fixture.sources.length} 条知乎出处
          </span>
        )}
      </header>
      {photo && imageSrc ? (
        <div className="studio-stage" data-case={photo.id}>
          <div className="studio-picture" inert={!!progress}>
            <Compare
              key={`${photo.id}-${imageSrc}`}
              polished={photo.images.aiStereotype}
              raw={imageSrc}
              amount={0}
              aspect={aspect}
              leftLabel="精修图"
              rightLabel="RawCam"
              renderAfter={photo.hotspots.length
                ? (split) => <StudioHotspots hotspots={photo.hotspots} split={split} />
                : undefined}
            />
          </div>
          {referenceSrc && !progress && (
            <figure className="studio-reference-inset">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={referenceSrc} alt={referenceGenerated ? "参考场景：AI 生成，非实拍" : "参考原图：真实手机照片"} />
              <figcaption>{referenceGenerated ? "参考场景 · AI 生成" : "参考原图"}</figcaption>
            </figure>
          )}
          {progress && (
            <div className="studio-progress-overlay">
              <StudioProgress fixture={photo} update={progress} onSkip={onSkip} />
            </div>
          )}
        </div>
      ) : notice ? (
        <div className="studio-stage studio-notice-stage">
          {notice.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="studio-notice-image" src={notice.image} alt="参考原图：真实手机照片" />
          ) : null}
          <div className="studio-notice">
            <ImageOff size={20} aria-hidden="true" />
            <strong>{notice.title}</strong>
            <p>{notice.body}</p>
          </div>
        </div>
      ) : !fixture.hasProfile && (
        <div className="studio-stage studio-gap-stage">
          <KnowledgeGap waitingSellersCount={fixture.waitingSellersCount} onToast={onToast} />
        </div>
      )}
    </main>
  );
}
