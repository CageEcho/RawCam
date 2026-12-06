import { Copy, Download, ImageOff, PanelsTopLeft } from "lucide-react";
import { studioPreviewAspect } from "@/lib/cases";
import { CHANNEL_NAME } from "@/lib/labels";
import type { ChannelKey, ChannelPreview } from "@/lib/types";
import { RoughPhoto } from "./rough-photo";

function HighlightedCopy({ text, terms }: { text: string; terms: ChannelPreview["highlightedTerms"] }) {
  if (terms.length === 0) return text;
  const termsByText = new Map(terms.map((item) => [item.term.toLowerCase(), item.zhNote]));
  const escaped = terms.map(({ term }) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "gi");

  return text.split(pattern).map((part, index) => {
    const explanation = termsByText.get(part.toLowerCase());
    return explanation ? <mark key={index} title={explanation}>{part}</mark> : part;
  });
}

export function StudioPreviews({
  previews, imageSrc, roughness, exportDisabled, onCopy, onDownload,
}: {
  previews: readonly ChannelPreview[];
  imageSrc?: string;
  roughness: number;
  exportDisabled: boolean;
  onCopy: (preview: ChannelPreview) => void;
  onDownload: (channel: ChannelKey) => void;
}) {
  return (
    <aside className="studio-panel studio-previews" aria-labelledby="studio-previews-title">
      <div className="studio-panel-heading studio-previews-heading">
        <PanelsTopLeft size={17} aria-hidden="true" />
        <h2 id="studio-previews-title">预览与文案 <span>(Social Media Previews)</span></h2>
      </div>
      <div className="studio-preview-list">
        {imageSrc ? previews.map((preview) => {
          const name = CHANNEL_NAME[preview.platform];
          return (
            <article key={preview.platform} className="studio-channel" data-platform={preview.platform}>
              <header className="studio-channel-heading">
                <h3><span aria-hidden="true" />{name}</h3>
                <span>{preview.aspectRatio.replace("/", ":")}</span>
              </header>
              <div className="studio-channel-content">
                <RoughPhoto
                  className="studio-channel-photo"
                  src={imageSrc}
                  amount={roughness}
                  aspect={studioPreviewAspect(preview)}
                  alt={`${name} 渠道裁切预览`}
                />
                <div className="studio-channel-copy">
                  {preview.title && (
                    <p className="studio-copy-title" lang="en">
                      <HighlightedCopy text={preview.title} terms={preview.highlightedTerms} />
                    </p>
                  )}
                  <p lang="en"><HighlightedCopy text={preview.copyEn} terms={preview.highlightedTerms} /></p>
                  {preview.hashtags.length > 0 && (
                    <ul className="studio-hashtags" lang="en" aria-label="标签">
                      {preview.hashtags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  )}
                  <p className="studio-translation">{preview.copyZh}</p>
                </div>
              </div>
              <footer className="studio-channel-actions">
                <button className="studio-button studio-button-small" type="button" aria-label={`Copy Text · ${name}`} onClick={() => onCopy(preview)}>
                  <Copy size={13} aria-hidden="true" /> Copy Text
                </button>
                <button
                  className="studio-button studio-button-small studio-icon-button"
                  type="button"
                  title={`下载 ${name} JPEG`}
                  aria-label={`下载 ${name} JPEG`}
                  disabled={exportDisabled}
                  onClick={() => onDownload(preview.platform)}
                >
                  <Download size={15} aria-hidden="true" />
                </button>
              </footer>
            </article>
          );
        }) : null}
        {(!imageSrc || previews.length === 0) && (
          <div className="studio-previews-empty">
            <ImageOff size={22} strokeWidth={1.65} aria-hidden="true" />
            <p>{imageSrc ? "在左侧勾选渠道，查看预览与文案。" : "待补齐实景档案后开放预览。"}</p>
          </div>
        )}
      </div>
    </aside>
  );
}
