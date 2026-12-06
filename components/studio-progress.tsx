import { ArrowRight, Check, FastForward, RefreshCw, ShieldAlert } from "lucide-react";
import type { PipelineUpdate } from "@/lib/pipeline";
import { STEP_ORDER } from "@/lib/steps";
import type { StudioPhotoCase } from "@/lib/types";

function Checkpoint({ fixture, resolved }: { fixture: StudioPhotoCase; resolved: boolean }) {
  const draft = fixture.images.blockedDraft;
  if (!draft) return null;
  const culture = fixture.id === "me-living";
  const Icon = culture ? ShieldAlert : RefreshCw;

  return (
    <aside className="studio-checkpoint">
      <h3><Icon size={17} aria-hidden="true" />{culture ? "文化风险检查" : "商品保真校验"}</h3>
      <div className="studio-checkpoint-grid">
        <figure data-current={!resolved}>
          <div className="studio-checkpoint-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={draft} alt={culture ? "含酒瓶和酒杯的拦截稿" : "耳朵被拉长、领子丢失的初稿"} />
            <span className="studio-stamp">{culture ? "已拦截 · 涉酒禁忌" : "已丢弃"}</span>
          </div>
          <figcaption>{culture ? "风险草稿 · 酒瓶与高脚杯" : "第 1 次生成 · 耳朵拉长／领子丢失"}</figcaption>
        </figure>
        <span className="studio-checkpoint-arrow" aria-hidden="true"><ArrowRight size={19} /></span>
        <figure data-current={resolved}>
          <div className="studio-checkpoint-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fixture.images.base} alt={culture ? "替换为小杯阿拉伯咖啡的合规稿" : "耳形与蕾丝领恢复的重试成片"} />
            {resolved ? (
              <span className="studio-stamp studio-stamp-pass">{culture ? "替换后通过" : "自动重试通过"}</span>
            ) : <span className="studio-stamp studio-stamp-pending">{culture ? "正在替换" : "正在重试"}</span>}
          </div>
          <figcaption>{culture ? "合规成片 · 阿拉伯小杯咖啡" : "重试成片 · 保留耳形与蕾丝领"}</figcaption>
        </figure>
      </div>
    </aside>
  );
}

export function StudioProgress({
  fixture, update, onSkip,
}: {
  fixture: StudioPhotoCase;
  update: PipelineUpdate;
  onSkip: () => void;
}) {
  const activeStep = STEP_ORDER.find((step) => step.key === update.activeKey);
  const activePhase = update.steps.find((step) => step.key === update.activeKey)?.phase;
  const resolved = activePhase === "regen" || activePhase === "retry";
  const showCheckpoint = (fixture.id === "me-living" && update.activeKey === "culture")
    || (fixture.id === "us-bedroom" && update.activeKey === "fidelity");

  return (
    <section className="studio-pipeline" aria-labelledby="studio-pipeline-title">
      <div className="studio-pipeline-heading">
        <div>
          <h2 id="studio-pipeline-title">正在生成实景图</h2>
          <p>本地演示 · {fixture.tabLabel} · {fixture.productName}</p>
        </div>
        <button type="button" className="studio-button studio-button-secondary" onClick={onSkip}>
          <FastForward size={15} aria-hidden="true" /> 快进 / 跳过
        </button>
      </div>
      <ol className="studio-timeline" aria-label="十步演示进度">
        {STEP_ORDER.map((step, index) => {
          const status = update.steps[index]?.status ?? "pending";
          const isActive = step.key === update.activeKey;
          return (
            <li key={step.key} aria-current={isActive ? "step" : undefined} data-state={status}>
              <span>{status === "done" ? <Check size={12} aria-label="完成" /> : String(step.n).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
            </li>
          );
        })}
      </ol>
      {showCheckpoint ? <Checkpoint fixture={fixture} resolved={resolved} /> : (
        <div className="studio-pipeline-live" role="status">
          <span className="studio-spinner" aria-hidden="true" />
          <div>
            <strong>{activeStep?.title ?? "载入成片"}</strong>
            <p>{activeStep?.copy ?? "准备渠道预览…"}</p>
          </div>
        </div>
      )}
    </section>
  );
}
