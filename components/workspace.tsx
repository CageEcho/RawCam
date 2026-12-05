"use client";

import { useRef, useState } from "react";
import { CASES, PRODUCTS } from "@/lib/cases";
import { resolveCase, mapProductUpload } from "@/lib/resolve";
import { runPipeline } from "@/lib/pipeline";
import { initialSteps } from "@/lib/steps";
import type { CaseId, Channel, Market, ProductId, Scene, StepKey, StepRuntime } from "@/lib/types";
import { ArtifactPanel } from "./artifact-panel";
import { ControlPanel } from "./control-panel";
import { Gallery } from "./gallery";
import { Header, type DemoUser } from "./header";
import { ProgressRail } from "./progress-rail";
import { ResultsPanel } from "./results-panel";
import { Compare } from "./compare";
import { KnowledgeGap } from "./knowledge-gap";
import { CHANNEL_ASPECT } from "@/lib/download";

type Job = {
  caseId: CaseId;
  market: Market;
  channel: Channel;
};

export function Workspace() {
  const [tab, setTab] = useState<"work" | "gallery">("work");
  const [user, setUser] = useState<DemoUser | null>(null);
  const [productId, setProductId] = useState<ProductId>("rabbit");
  const [market, setMarket] = useState<Market>("us");
  const [scene, setScene] = useState<Scene>("bedroom");
  const [channel, setChannel] = useState<Channel>("pinterest");
  const [roughness, setRoughness] = useState(68);
  const [ownPhoto, setOwnPhoto] = useState(false);
  const [pace, setPace] = useState<"talk" | "fast">("talk");
  const [note, setNote] = useState<string | null>(null);
  const [uploadThumbs, setUploadThumbs] = useState<string[]>([]);
  const [sceneThumb, setSceneThumb] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [steps, setSteps] = useState<StepRuntime[]>(initialSteps());
  const [activeKey, setActiveKey] = useState<StepKey | null>(null);
  const [focus, setFocus] = useState<StepKey | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const runId = useRef(0);

  const resolved = resolveCase({ productId, market, scene, ownPhoto });
  const preview = resolved.caseId ? CASES[resolved.caseId] : null;

  function applyProduct(id: ProductId) {
    const product = PRODUCTS[id];
    setProductId(id);
    setMarket(product.market);
    setScene(product.scene);
    setChannel(product.channel);
    setUploadThumbs([]);
    setNote(null);
  }

  function useCase(id: CaseId) {
    const fixture = CASES[id];
    setTab("work");
    setProductId(fixture.productId);
    setMarket(fixture.market);
    setScene(fixture.scene);
    setChannel(fixture.channel);
    setOwnPhoto(id === "own-room");
    setNote(
      id === "own-room"
        ? "已选「晨租卧室」。生成时会跳过检索。"
        : null,
    );
    setUploadThumbs([]);
    setFocus(null);
    setActiveKey(null);
    setSteps(initialSteps());
    setJob(null);
    setPhase("idle");
  }

  async function generate() {
    if (resolved.gap || !resolved.caseId) return;
    abortRef.current?.abort();
    const id = ++runId.current;
    const controller = new AbortController();
    abortRef.current = controller;
    const fixture = CASES[resolved.caseId];
    const nextJob = { caseId: resolved.caseId, market, channel };
    setPhase("running");
    setFocus(null);
    setActiveKey("parse");
    setSteps(initialSteps());
    setTab("work");
    try {
      await runPipeline({
        fixture,
        market,
        channel,
        roughness,
        pace: pace === "fast" ? 0.28 : 1,
        signal: controller.signal,
        onUpdate: ({ steps: nextSteps, activeKey: key }) => {
          if (runId.current !== id) return;
          setSteps(nextSteps);
          setActiveKey(key);
        },
      });
      if (runId.current !== id) return;
      setJob(nextJob);
      setPhase("done");
      setActiveKey(null);
    } catch (error) {
      if (runId.current !== id) return;
      if (error instanceof DOMException && error.name === "AbortError") {
        setPhase(job ? "done" : "idle");
        return;
      }
      setPhase(job ? "done" : "idle");
      setNote("这一次中断了。可以再生成。");
    }
  }

  const runningFixture = phase === "running" ? preview : null;
  const shownKey = phase === "running" ? activeKey : focus;
  const shownFixture = phase === "running" ? preview : job ? CASES[job.caseId] : null;
  const stale = Boolean(job && preview && preview.id !== job.caseId);
  const showGap = Boolean(resolved.gap) && phase !== "running";
  const displayMarket = stale && job ? job.market : market;
  const displayChannel = stale && job ? job.channel : channel;

  return (
    <div className="min-h-full bg-[#efe8dc] text-[#1c1915]">
      <Header
        tab={tab}
        onTab={setTab}
        user={user}
        onLogin={() => setUser({ name: "林夏", handle: "演示卖家" })}
      />
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[380px_minmax(0,1fr)]">
        <ControlPanel
          productId={productId}
          market={market}
          scene={scene}
          channel={channel}
          roughness={roughness}
          ownPhoto={ownPhoto}
          pace={pace}
          note={note}
          uploadThumbs={uploadThumbs}
          sceneThumb={sceneThumb}
          running={phase === "running"}
          onProduct={applyProduct}
          onMarket={setMarket}
          onScene={setScene}
          onChannel={setChannel}
          onRoughness={setRoughness}
          onOwnPhoto={setOwnPhoto}
          onPace={setPace}
          onProductFiles={(files) => {
            if (!files?.length) return;
            const list = Array.from(files).slice(0, 3);
            const mapped = mapProductUpload(list);
            applyProduct(mapped.productId);
            setOwnPhoto(false);
            setNote(mapped.note);
            setUploadThumbs(list.map((file) => URL.createObjectURL(file)));
          }}
          onSceneFile={(file) => {
            if (!file) return;
            setOwnPhoto(true);
            setSceneThumb(URL.createObjectURL(file));
            setNote("已选择场景照片。演示不读取内容，也不会上传。生成时使用预设房间「晨租卧室」，并跳过第 3、4 步。");
          }}
          gap={Boolean(resolved.gap)}
          onGenerate={generate}
          onStop={() => {
            abortRef.current?.abort();
            setPhase(job ? "done" : "idle");
            setActiveKey(null);
          }}
        />
        <main className="min-w-0 px-4 py-5 sm:px-6">
          <p className="mb-4 text-xs leading-5 text-[#6e675e]">
            演示模式 · 未连接知乎账号 · 不会发布任何内容 · 不调用模型
          </p>
          {tab === "gallery" ? <Gallery onUse={useCase} /> : null}
          {tab === "work" && showGap ? <KnowledgeGap /> : null}
          {tab === "work" && !showGap ? (
            <div className="space-y-5">
              {phase !== "idle" ? (
                <ProgressRail
                  steps={steps}
                  activeKey={phase === "running" ? activeKey : null}
                  focus={focus}
                  onFocus={(key) => setFocus((current) => (current === key ? null : key))}
                />
              ) : null}
              {phase === "running" && shownKey && runningFixture ? (
                <ArtifactPanel
                  fixture={runningFixture}
                  stepKey={shownKey}
                  phase={steps.find((step) => step.key === shownKey)?.phase ?? ""}
                  market={displayMarket}
                  channel={displayChannel}
                  roughness={roughness}
                />
              ) : null}
              {phase === "done" && focus && shownFixture ? (
                <div className="space-y-3">
                  <button type="button" className="text-sm underline" onClick={() => setFocus(null)}>
                    回到成片
                  </button>
                  <ArtifactPanel
                    fixture={shownFixture}
                    stepKey={focus}
                    phase={steps.find((step) => step.key === focus)?.phase ?? "done"}
                    market={displayMarket}
                    channel={displayChannel}
                    roughness={roughness}
                  />
                </div>
              ) : null}
              {phase === "done" && job && !focus ? (
                <ResultsPanel
                  key={job.caseId}
                  fixture={CASES[job.caseId]}
                  market={displayMarket}
                  channel={displayChannel}
                  roughness={roughness}
                  steps={steps}
                  stale={stale}
                />
              ) : null}
              {phase === "idle" && preview ? (
                <section className="space-y-3">
                  <div>
                    <h2 className="text-2xl">先看有档案和无档案</h2>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[#6e675e]">
                      {preview.title}。左侧是没有知乎档案时容易做成的样子，右侧只用摘录里写过的细节。点「生成场景图」才会走完 10 步。
                    </p>
                  </div>
                  <Compare
                    polished={preview.without[0]?.src ?? preview.polished}
                    raw={preview.results[0].src}
                    amount={roughness}
                    aspect={CHANNEL_ASPECT[channel]}
                    leftLabel={preview.without.length > 0 ? "无档案" : "白底"}
                    rightLabel="有档案"
                  />
                </section>
              ) : null}
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
