"use client";

import { CheckCircle2, CircleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CASES, STUDIO_CASES, studioPreviewAspect, studioPreviewText } from "@/lib/cases";
import { downloadBundle, renderLabeledJpeg, saveBlob } from "@/lib/download";
import { CHANNEL_NAME, MARKET_LABEL, SCENE_LABEL } from "@/lib/labels";
import { runPipeline, type PipelineUpdate } from "@/lib/pipeline";
import {
  MARKET_REFERENCES, PRESET_PRODUCTS, REFERENCE_PHOTOS, pendingShotFile, presetCaption, presetShot,
  productsFor, readyReferences,
  referenceCitations, referenceHotspots,
  type PresetMarket, type PresetProductId, type ReferenceId,
} from "@/lib/presets";
import { evaluateCulture } from "@/lib/rules";
import type {
  ChannelKey, ChannelPreview, Market, StudioCaseConfig, StudioCaseId, StudioPhotoCase,
} from "@/lib/types";
import { Header } from "./header";
import { StudioCanvas } from "./studio-canvas";
import { StudioSettings } from "./studio-settings";
import { StudioZhihuPanel } from "./studio-zhihu-panel";

const marketCases: Record<Market, StudioCaseId> = {
  us: "us-bedroom", jp: "jp-desk", me: "me-living", br: "br-gap",
};
const channelOrder: ChannelKey[] = ["tiktok", "pinterest", "meta"];
const channelAspect: Record<ChannelKey, ChannelPreview["aspectRatio"]> = { tiktok: "9/16", pinterest: "2/3", meta: "1/1" };
const defaultChannels: readonly ChannelKey[] = ["tiktok", "pinterest"];
/** Realism comes from the shot itself, so exports are not degraded further. */
const roughness = 0;

/** The market's studio case, with Zhihu sources kept as a profile rather than claims about a picture. */
function marketCase(market: Exclude<Market, "br">): StudioPhotoCase {
  const base = STUDIO_CASES[marketCases[market]] as StudioPhotoCase;
  return { ...base, sources: base.sources.map((source) => ({ ...source, claim: "" })), hotspots: [] };
}

/** Fill the market case with the product and the real reference photo the seller picked. */
function presetCase(productId: PresetProductId, referenceId: ReferenceId): StudioPhotoCase | null {
  const shot = presetShot(productId, referenceId);
  if (!shot) return null;
  const reference = REFERENCE_PHOTOS[referenceId];
  const product = PRESET_PRODUCTS[productId];
  const market = marketCase(reference.market);
  const draft = reference.alcoholDraft?.product === productId ? reference.alcoholDraft.src : undefined;
  return {
    ...market,
    sources: reference.spots?.length ? referenceCitations(reference) : market.sources,
    hotspots: referenceHotspots(reference),
    productName: product.name,
    images: { base: shot.rough, aiStereotype: shot.polished, blockedDraft: draft },
    previews: channelOrder.map((platform) => ({
      platform,
      aspectRatio: channelAspect[platform],
      highlightedTerms: [],
      ...presetCaption(product, reference, platform),
    })),
  };
}

async function renderStudioJpeg(fixture: StudioPhotoCase, preview: ChannelPreview, src: string) {
  const blob = await renderLabeledJpeg({
    src,
    channel: preview.platform,
    aspect: studioPreviewAspect(preview),
    roughness,
    description: `AI-generated RawCam demo. ${fixture.productName}. ${CHANNEL_NAME[preview.platform]}. ${preview.copyEn}`,
  });
  return { name: `rawcam_${fixture.productName}_${preview.platform}.jpg`, blob };
}

export function Workspace() {
  const [productId, setProductId] = useState<PresetProductId>("bunny");
  const [market, setMarket] = useState<Market>("us");
  const [referenceId, setReferenceId] = useState<ReferenceId | null>(MARKET_REFERENCES.us[0]);
  const [channels, setChannels] = useState(defaultChannels);
  const [progress, setProgress] = useState<PipelineUpdate | null>(null);
  const [exporting, setExporting] = useState<"zip" | ChannelKey | null>(null);
  const [toast, setToast] = useState<{ message: string; error: boolean } | null>(null);
  const runningJob = useRef<AbortController | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const product = PRESET_PRODUCTS[productId];
  const reference = referenceId ? REFERENCE_PHOTOS[referenceId] : null;
  const shotCase = referenceId ? presetCase(productId, referenceId) : null;
  const fixture: StudioCaseConfig = shotCase ?? (market === "br" ? STUDIO_CASES["br-gap"] : marketCase(market));
  const notice = shotCase || market === "br" ? undefined : reference && referenceId ? {
    title: `${product.name}的成片还在制作`,
    body: `这张真实参考照片已经选好。用图生图生成后，把 ${pendingShotFile(productId, referenceId)} 放进 public/presets/real/ 即可上线。`,
    image: reference.photo,
  } : {
    title: `${MARKET_LABEL[market]}暂无真实参考照片`,
    body: "还没有收集到当地真实手机拍摄的照片。右侧是这个市场已经整理好的知乎场景档案。",
  };
  const title = reference ? `${MARKET_LABEL[reference.market]} · ${reference.label}` : `${MARKET_LABEL[market]} · ${SCENE_LABEL[fixture.scene]}`;
  const previews = shotCase ? shotCase.previews.filter((preview) => channels.includes(preview.platform)) : [];
  const image = shotCase?.images.base ?? null;
  const exportDisabled = !image || previews.length === 0 || !!progress || !!exporting;

  useEffect(() => () => {
    runningJob.current?.abort();
    clearTimeout(toastTimer.current);
  }, []);

  function notify(message: string, error = false) {
    clearTimeout(toastTimer.current);
    setToast({ message, error });
    toastTimer.current = setTimeout(() => setToast(null), 3700);
  }

  function stopPipeline() {
    runningJob.current?.abort();
    runningJob.current = null;
    setProgress(null);
  }

  function changeProduct(id: PresetProductId) {
    stopPipeline();
    setProductId(id);
  }

  /** Keep the picked product if it has a shot for this reference, otherwise switch to one that does. */
  function keepProductFor(reference: ReferenceId | null) {
    const available = productsFor(reference);
    if (available.length && !available.includes(productId)) setProductId(available[0]);
  }

  function changeMarket(next: Market) {
    stopPipeline();
    setMarket(next);
    const reference = next === "br" ? null : readyReferences(next as PresetMarket)[0] ?? null;
    setReferenceId(reference);
    keepProductFor(reference);
  }

  function changeReference(id: ReferenceId) {
    stopPipeline();
    setReferenceId(id);
    keepProductFor(id);
  }

  function toggleChannel(channel: ChannelKey) {
    setChannels((current) => current.includes(channel) ? current.filter((item) => item !== channel) : [...current, channel]);
  }

  async function generate() {
    if (!shotCase || runningJob.current) return;

    const controller = new AbortController();
    runningJob.current = controller;
    try {
      await runPipeline({
        fixture: CASES[shotCase.id],
        market: shotCase.market,
        signal: controller.signal,
        onUpdate: (update) => {
          if (runningJob.current === controller && update.activeKey) setProgress(update);
        },
      });
      if (runningJob.current === controller) notify("实景成片已就绪");
    } catch {
      if (!controller.signal.aborted) notify("演示暂时中断，请再试一次。", true);
    } finally {
      if (runningJob.current === controller) {
        runningJob.current = null;
        setProgress(null);
      }
    }
  }

  async function exportImages(target: "zip" | ChannelKey) {
    if (!shotCase || !image || exportDisabled || runningJob.current) return;
    const selected = target === "zip" ? previews : previews.filter((preview) => preview.platform === target);
    if (!selected.length) return;

    setExporting(target);
    try {
      const images = await Promise.all(selected.map((preview) => renderStudioJpeg(shotCase, preview, image)));
      if (target === "zip") {
        const caption = selected.map((preview) => [
          `${CHANNEL_NAME[preview.platform]} · ${preview.aspectRatio.replace("/", ":")}`,
          studioPreviewText(preview),
          preview.copyZh,
        ].join("\n")).join("\n\n");
        const report = evaluateCulture(shotCase.market, []);
        const rules = report.checked.map(({ title, status, detail }) => `${title} · ${status}：${detail}`);
        const sources = shotCase.sources.map(({ title, url }) => `${title}  ${url}`);
        await downloadBundle({
          images,
          caption,
          report: [report.summary, ...rules, "", "场景出处（本地搜索摘要）", ...sources].join("\n"),
          filename: `rawcam_${productId}_${referenceId}.zip`,
        });
        notify(`已导出 ${images.length} 个渠道的素材包`);
      } else {
        const [{ blob, name }] = images;
        saveBlob(blob, name);
        notify(`已导出 ${CHANNEL_NAME[target]} JPEG`);
      }
    } catch (error) {
      notify(error instanceof Error ? error.message : "导出失败，请再试一次。", true);
    } finally {
      setExporting(null);
    }
  }

  return (
    <div className="studio-shell">
      <Header
        channels={channels}
        exportDisabled={exportDisabled}
        exporting={exporting === "zip"}
        onChannel={toggleChannel}
        onExport={() => void exportImages("zip")}
      />
      <div className="studio-grid">
        <StudioSettings
          productId={productId}
          market={market}
          scene={fixture.scene}
          referenceId={referenceId}
          running={!!progress}
          canGenerate={!!shotCase}
          showChecks={fixture.hasProfile}
          onProduct={changeProduct}
          onMarket={changeMarket}
          onReference={changeReference}
          onGenerate={() => void generate()}
        />
        <StudioCanvas
          fixture={fixture}
          title={title}
          imageSrc={image ?? undefined}
          referenceSrc={shotCase ? reference?.photo : undefined}
          referenceGenerated={reference?.generated}
          aspect={reference?.aspect}
          notice={notice}
          progress={progress}
          onSkip={stopPipeline}
          onToast={notify}
        />
        <StudioZhihuPanel fixture={fixture} />
      </div>
      <div className="studio-toast-region" role="status" aria-live="polite" aria-atomic="true">
        {toast && (
          <div className="studio-toast" data-error={toast.error}>
            {toast.error ? <CircleAlert size={17} aria-hidden="true" /> : <CheckCircle2 size={17} aria-hidden="true" />}
            {toast.message}
          </div>
        )}
      </div>
    </div>
  );
}
