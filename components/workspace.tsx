"use client";

import { CheckCircle2, CircleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  CASES, PRODUCTS, STUDIO_CASES, resolveStudioImage, selectedStudioPreviews,
  studioPreviewAspect, studioPreviewText,
} from "@/lib/cases";
import { copyText } from "@/lib/clipboard";
import { downloadBundle, renderLabeledJpeg, saveBlob } from "@/lib/download";
import { CHANNEL_NAME } from "@/lib/labels";
import { runPipeline, type PipelineUpdate } from "@/lib/pipeline";
import { mapProductUpload } from "@/lib/resolve";
import { evaluateCulture } from "@/lib/rules";
import type {
  ChannelKey, ChannelPreview, Market, ModelMode, ProductId,
  StudioCaseConfig, StudioCaseId, StudioPhotoCase, StudioPhotoId, StudioScene,
} from "@/lib/types";
import { Header } from "./header";
import { StudioCanvas } from "./studio-canvas";
import { StudioPreviews } from "./studio-previews";
import { StudioSettings } from "./studio-settings";

const marketCases: Record<Market, StudioCaseId> = {
  us: "us-bedroom", jp: "jp-desk", me: "me-living", br: "br-gap",
};
const productCases: Record<ProductId, StudioPhotoId> = {
  rabbit: "us-bedroom", cat: "jp-desk", puff: "me-living",
};
const defaultChannels: readonly ChannelKey[] = ["tiktok", "pinterest"];
const defaultRoughness = 70;

async function renderStudioJpeg(fixture: StudioPhotoCase, preview: ChannelPreview, src: string, roughness: number) {
  const blob = await renderLabeledJpeg({
    src,
    channel: preview.platform,
    aspect: studioPreviewAspect(preview),
    roughness,
    description: `AI-generated RawCam demo. ${fixture.tabLabel}. ${CHANNEL_NAME[preview.platform]}. ${preview.copyEn}`,
  });
  return { name: `rawcam_${fixture.id}_${preview.platform}_r${roughness}.jpg`, blob };
}

export function Workspace() {
  const [caseId, setCaseId] = useState<StudioCaseId>("us-bedroom");
  const [scene, setScene] = useState<StudioScene>("bedroom");
  const [model, setModel] = useState<ModelMode>("none");
  const [channels, setChannels] = useState(defaultChannels);
  const [roughness, setRoughness] = useState(defaultRoughness);
  const [upload, setUpload] = useState<{ name: string; url: string; productId: ProductId } | null>(null);
  const [progress, setProgress] = useState<PipelineUpdate | null>(null);
  const [exporting, setExporting] = useState<"zip" | ChannelKey | null>(null);
  const [toast, setToast] = useState<{ message: string; error: boolean } | null>(null);
  const runningJob = useRef<AbortController | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const fixture: StudioCaseConfig = STUDIO_CASES[caseId];
  const image = fixture.hasProfile ? resolveStudioImage(fixture, model) : null;
  const previews = selectedStudioPreviews(fixture, channels);
  const uploadPreview = upload ? {
    name: upload.name,
    caption: fixture.hasProfile && fixture.productId !== upload.productId
      ? `本机预览 · 成片用${fixture.productName}预设`
      : "本机预览",
  } : undefined;
  const exportDisabled = !image || previews.length === 0 || !!progress || !!exporting;

  useEffect(() => () => {
    runningJob.current?.abort();
    clearTimeout(toastTimer.current);
  }, []);

  useEffect(() => () => {
    if (upload) URL.revokeObjectURL(upload.url);
  }, [upload]);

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

  function changeCase(id: StudioCaseId) {
    stopPipeline();
    setCaseId(id);
    setScene(STUDIO_CASES[id].scene);
  }

  function selectScript(id: StudioCaseId) {
    changeCase(id);
    setUpload(null);
    setModel("none");
    setChannels(defaultChannels);
    setRoughness(defaultRoughness);
    setToast(null);
  }

  function uploadImage(file: File) {
    if (file.type && !file.type.startsWith("image/")) {
      notify("请选择本地图片文件。", true);
      return;
    }
    const preset = mapProductUpload([file]);
    setUpload({ name: file.name, url: URL.createObjectURL(file), productId: preset.productId });
    if (!fixture.hasProfile) {
      notify("商品图已在本机预览。");
      return;
    }
    changeCase(productCases[preset.productId]);
    notify(preset.note);
  }

  function toggleChannel(channel: ChannelKey) {
    setChannels((current) => current.includes(channel) ? current.filter((item) => item !== channel) : [...current, channel]);
  }

  async function generate() {
    if (!fixture.hasProfile || runningJob.current) return;

    const controller = new AbortController();
    runningJob.current = controller;
    try {
      await runPipeline({
        fixture: CASES[fixture.id],
        market: fixture.market,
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

  async function copyChannel(preview: ChannelPreview) {
    try {
      await copyText(studioPreviewText(preview));
      notify(`已复制 ${CHANNEL_NAME[preview.platform]} 文案`);
    } catch {
      notify("未能写入剪贴板，可选中文案手动复制。", true);
    }
  }

  async function exportImages(target: "zip" | ChannelKey) {
    if (!fixture.hasProfile || !image || exportDisabled || runningJob.current) return;
    const selected = target === "zip" ? previews : previews.filter((preview) => preview.platform === target);
    if (!selected.length) return;

    setExporting(target);
    try {
      const images = await Promise.all(selected.map((preview) => renderStudioJpeg(fixture, preview, image.src, roughness)));
      if (target === "zip") {
        const caption = selected.map((preview) => [
          `${CHANNEL_NAME[preview.platform]} · ${preview.aspectRatio.replace("/", ":")}`,
          studioPreviewText(preview),
          preview.copyZh,
        ].join("\n")).join("\n\n");
        const report = evaluateCulture(fixture.market, CASES[fixture.id].draftFlags);
        const rules = report.checked.map(({ title, status, detail }) => `${title} · ${status}：${detail}`);
        const sources = fixture.sources.map(({ title, url }) => `${title}  ${url}`);
        await downloadBundle({
          images,
          caption,
          report: [report.summary, ...rules, "", "场景出处（本地搜索摘要）", ...sources].join("\n"),
          filename: `rawcam_${fixture.id}_studio_r${roughness}.zip`,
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
        activeCase={caseId}
        exportDisabled={exportDisabled}
        exporting={exporting === "zip"}
        onCase={selectScript}
        onExport={() => void exportImages("zip")}
      />
      <div className="studio-grid">
        <StudioSettings
          productName={fixture.productName}
          thumbnail={upload?.url ?? (fixture.hasProfile ? PRODUCTS[fixture.productId].images[0].src : undefined)}
          upload={uploadPreview}
          market={fixture.market}
          scene={scene}
          model={model}
          enabledChannels={channels}
          sceneFallback={fixture.hasProfile && scene !== fixture.scene ? fixture.scene : undefined}
          modelFallback={!!image?.fallback}
          running={!!progress}
          hasProfile={fixture.hasProfile}
          onUpload={uploadImage}
          onMarket={(market) => changeCase(marketCases[market])}
          onScene={setScene}
          onModel={setModel}
          onChannel={toggleChannel}
          onGenerate={() => void generate()}
        />
        <StudioCanvas
          fixture={fixture}
          imageSrc={image?.src}
          roughness={roughness}
          progress={progress}
          onRoughness={setRoughness}
          onSkip={stopPipeline}
          onToast={notify}
        />
        <StudioPreviews
          previews={previews}
          imageSrc={image?.src}
          roughness={roughness}
          exportDisabled={exportDisabled}
          onCopy={(preview) => void copyChannel(preview)}
          onDownload={(channel) => void exportImages(channel)}
        />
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
