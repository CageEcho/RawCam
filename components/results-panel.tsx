"use client";

import { useState } from "react";
import { refById } from "@/lib/cases";
import { CHANNEL_ASPECT, CHANNEL_LABEL, downloadBundle, renderLabeledJpeg, saveBlob } from "@/lib/download";
import { MARKET_LABEL } from "@/lib/labels";
import { evaluateCulture } from "@/lib/rules";
import type { CaseFixture, Channel, Market, StepRuntime } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Compare } from "./compare";
import { RoughPhoto } from "./rough-photo";
import { RulesDialog } from "./rules-dialog";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ZhihuList } from "./zhihu-list";

export function ResultsPanel({
  fixture,
  market,
  channel,
  roughness,
  steps,
  stale,
}: {
  fixture: CaseFixture;
  market: Market;
  channel: Channel;
  roughness: number;
  steps: StepRuntime[];
  stale: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const [profileMode, setProfileMode] = useState<"with" | "without">("with");
  const [tab, setTab] = useState<"ref" | "culture" | "caption" | "log">("ref");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const aspect = CHANNEL_ASPECT[channel];
  const showingWithout = profileMode === "without" && fixture.without.length > 0;
  const visible = showingWithout ? fixture.without : fixture.results;
  const index = Math.min(selected, Math.max(visible.length - 1, 0));
  const current = fixture.results[Math.min(selected, fixture.results.length - 1)] ?? fixture.results[0];
  const visibleSrc = visible[index]?.src ?? current.src;
  const reference = refById(fixture, current.refId);
  const report = evaluateCulture(market, fixture.draftFlags);
  const caption = fixture.captions[channel];

  async function downloadOne() {
    setBusy(true);
    setError(null);
    try {
      const blob = await renderLabeledJpeg({
        src: visibleSrc,
        channel,
        roughness,
        description: `AI-generated RawCam demo image. ${fixture.title}. Roughness ${roughness}. ${caption.text}`,
      });
      saveBlob(blob, `rawcam_${fixture.id}_${selected + 1}_${channel}_r${roughness}.jpg`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "下载失败");
    } finally {
      setBusy(false);
    }
  }

  async function downloadAll() {
    setBusy(true);
    setError(null);
    try {
      const images = [];
      for (let index = 0; index < fixture.results.length; index += 1) {
        const blob = await renderLabeledJpeg({
          src: fixture.results[index].src,
          channel,
          roughness,
          description: `AI-generated RawCam demo image ${index + 1}. ${fixture.title}.`,
        });
        images.push({
          name: `rawcam_${fixture.id}_${index + 1}_${channel}_r${roughness}.jpg`,
          blob,
        });
      }
      const reportText = [
        report.summary,
        ...report.checked.map((item) => `${item.id} ${item.title} ${item.status} ${item.detail}`),
      ].join("\n");
      await downloadBundle({
        images,
        caption: `${caption.langLabel}\n${caption.text}\n\n对照：${caption.gloss}`,
        report: reportText,
        filename: `rawcam_${fixture.id}_${channel}_r${roughness}.zip`,
      });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "打包失败");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {stale ? (
        <p className="border border-[#8a5a12] bg-[#f8efd8] px-3 py-2 text-sm text-[#8a5a12]">
          左侧商品或场景已经改了，画面仍是上一次生成。再点一次「生成场景图」才会换预设。
        </p>
      ) : null}
      {fixture.without.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#6e675e]">同一只毛绒</span>
          <button
            type="button"
            onClick={() => setProfileMode("without")}
            className={profileMode === "without" ? "border border-[#1c1915] bg-[#1c1915] px-3 py-1 text-sm text-[#fbf8f3]" : "border border-[#ddd4c6] bg-white px-3 py-1 text-sm"}
          >
            无档案
          </button>
          <button
            type="button"
            onClick={() => setProfileMode("with")}
            className={profileMode === "with" ? "border border-[#1c1915] bg-[#1c1915] px-3 py-1 text-sm text-[#fbf8f3]" : "border border-[#ddd4c6] bg-white px-3 py-1 text-sm"}
          >
            有档案
          </button>
        </div>
      ) : null}
      {fixture.honesty ? <p className="text-sm leading-6 text-[#6e675e]">{fixture.honesty}</p> : null}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl">{fixture.title}</h2>
          <p className="mt-1 text-sm text-[#6e675e]">
            {fixture.place} · {CHANNEL_LABEL[channel]} · 粗糙度 {roughness}
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" disabled={busy} onClick={downloadOne}>
            下载此张
          </Button>
          <Button type="button" variant="dark" disabled={busy} onClick={downloadAll}>
            下载 4 张与文案
          </Button>
        </div>
      </div>
      {error ? <p className="text-sm text-[#8f2d2a]">{error}</p> : null}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {visible.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelected(itemIndex);
              setTab("ref");
            }}
            className={cn(
              "w-full text-left",
              index === itemIndex ? "outline outline-2 outline-[#8f2d2a]" : "",
            )}
          >
            <RoughPhoto
              src={item.src}
              alt={`${fixture.title} 场景 ${itemIndex + 1}`}
              amount={showingWithout ? 0 : roughness}
              aspect={aspect}
              className="w-full"
            />
            <span className="mt-2 block text-xs text-[#6e675e]">
              {showingWithout ? "无档案" : "有档案"} {itemIndex + 1}
              {"note" in item ? ` · ${item.note}` : ""}
            </span>
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <p className="mb-2 text-xs text-[#6e675e]">
            {fixture.without.length > 0 ? "无档案 / 有档案 · 左右拖。粗糙度只作用在有档案这一侧。" : "白底商品 / 后院成片"}
          </p>
          <Compare
            polished={fixture.without[0]?.src ?? fixture.polished}
            raw={fixture.results[Math.min(index, fixture.results.length - 1)]?.src ?? current.src}
            amount={roughness}
            aspect={aspect}
            leftLabel={fixture.without.length > 0 ? "无档案" : "白底"}
            rightLabel="有档案"
          />
        </div>
        <div>
          <div className="flex flex-wrap gap-1 border-b border-[#ddd4c6]">
            {(
              [
                ["ref", "参考与来源"],
                ["culture", "文化审查"],
                ["caption", "文案"],
                ["log", "任务日志"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={cn(
                  "px-3 py-2 text-sm",
                  tab === id ? "border-b-2 border-[#8f2d2a]" : "text-[#6e675e]",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="pt-4">
            {tab === "ref" ? (
              <div className="space-y-3">
                <div className="grid grid-cols-[120px_1fr] gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={reference.src} alt="参考照片" className="aspect-[3/4] w-full object-cover" />
                  <div className="text-sm leading-6">
                    <p>参考分 {reference.score.toFixed(2)}</p>
                    <p className="text-[#6e675e]">{reference.reasons.join(" · ")}</p>
                    <p className="mt-2 text-xs text-[#6e675e]">来源：{reference.source}</p>
                    <p className="text-xs text-[#6e675e]">许可：{reference.license}</p>
                  </div>
                </div>
                {showingWithout ? (
                  <p className="text-sm leading-6">无档案不挂知乎出处。它是样板间刻板印象，用来和右侧有档案的成片对照。</p>
                ) : (
                  <ZhihuList items={current.citations} />
                )}
              </div>
            ) : null}
            {tab === "culture" ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={report.finalLevel === "low" ? "pass" : "warn"}>
                    处置后风险 {report.finalLevel === "low" ? "低" : report.finalLevel}
                  </Badge>
                  <span className="text-xs text-[#6e675e]">{MARKET_LABEL[market]}市场</span>
                  <RulesDialog />
                </div>
                <p className="text-sm leading-6">{report.summary}</p>
                <ul className="space-y-2">
                  {report.checked.map((item) => (
                    <li key={item.id} className="border border-[#ddd4c6] bg-white px-3 py-2 text-sm">
                      <span className="font-mono text-[11px] text-[#6e675e]">{item.id}</span>
                      <span className="mt-1 block">
                        {item.title} · {item.status === "resolved" ? "已处置" : item.status === "review" ? "需复核" : "通过"}
                      </span>
                      <span className="mt-1 block text-xs text-[#6e675e]">{item.detail}</span>
                    </li>
                  ))}
                </ul>
                {fixture.blocked ? (
                  <aside className="grid gap-3 border border-[#8f2d2a] bg-[#fbf8f3] p-3 md:grid-cols-[160px_1fr]">
                    <figure className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={fixture.blocked.src} alt="预设违规样例" className="w-full object-cover" />
                      <span className="absolute top-2 left-2 bg-[#8f2d2a] px-1.5 py-0.5 text-[10px] text-white">
                        已拦截
                      </span>
                    </figure>
                    <div className="text-sm leading-6">
                      <p className="font-medium">预设违规样例</p>
                      <p className="mt-1 text-[#6e675e]">{fixture.blocked.reason}</p>
                      <p className="mt-2">
                        {market === "me"
                          ? "中东市场把酒瓶和高脚杯判为高风险。处置后的成片是小杯咖啡，不是这张。"
                          : "这张只在中东市场触发酒精规则。当前市场没有把它算作命中。"}
                      </p>
                    </div>
                  </aside>
                ) : null}
                {report.sources.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-xs text-[#6e675e]">酒精规则引用的知乎摘要。点开是原帖，这里不是全文。</p>
                    {report.sources.map((source) => (
                      <article key={source.url} className="border border-[#ddd4c6] bg-white p-3">
                        <a href={source.url} target="_blank" rel="noreferrer" className="text-sm underline">
                          {source.title}
                        </a>
                        <p className="mt-1 text-xs leading-5 text-[#6e675e]">{source.excerpt}</p>
                      </article>
                    ))}
                  </div>
                ) : null}
                {report.thinNote ? <p className="text-xs leading-5 text-[#8a5a12]">{report.thinNote}</p> : null}
              </div>
            ) : null}
            {tab === "caption" ? (
              <div className="space-y-3">
                <p className="text-xs text-[#6e675e]">
                  {caption.langLabel} · {CHANNEL_LABEL[channel]} · 不是买家评价
                </p>
                <p
                  dir={caption.dir}
                  className="whitespace-pre-wrap text-xl leading-9"
                  style={
                    caption.dir === "rtl"
                      ? { fontFamily: '"Noto Naskh Arabic", "Noto Sans Arabic", serif' }
                      : undefined
                  }
                >
                  {caption.text}
                </p>
                <p className="text-sm leading-6 text-[#6e675e]">卖家对照，不作为发布文案：{caption.gloss}</p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => navigator.clipboard.writeText(caption.text)}
                >
                  复制文案
                </Button>
              </div>
            ) : null}
            {tab === "log" ? (
              <ol className="space-y-1 font-mono text-xs leading-6">
                {steps.map((step, index) => (
                  <li key={step.key} className="flex justify-between gap-3 border-b border-[#eee6da] py-1">
                    <span>
                      {String(index + 1).padStart(2, "0")} {step.key}
                    </span>
                    <span className="text-[#6e675e]">
                      {step.status === "skipped"
                        ? "跳过"
                        : step.status === "done"
                          ? `${(step.elapsedMs / 1000).toFixed(1)}s`
                          : step.status}
                    </span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
