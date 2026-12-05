"use client";

import { refById } from "@/lib/cases";
import { evaluateCulture } from "@/lib/rules";
import { STEP_ORDER } from "@/lib/steps";
import type { CaseFixture, Channel, Market, StepKey } from "@/lib/types";
import { CHANNEL_LABEL } from "@/lib/download";
import { JsonBlock } from "./json-block";
import { RulesDialog } from "./rules-dialog";

export function ArtifactPanel({
  fixture,
  stepKey,
  phase,
  market,
  channel,
  roughness,
}: {
  fixture: CaseFixture;
  stepKey: StepKey;
  phase: string;
  market: Market;
  channel: Channel;
  roughness: number;
}) {
  const spec = STEP_ORDER.find((step) => step.key === stepKey)!;
  const report = evaluateCulture(market, fixture.draftFlags);
  const failed = fixture.fidelity.attempts.find((item) => !item.pass);
  const retried = fixture.fidelity.attempts.filter(
    (item) => item.imageIndex === failed?.imageIndex && item.pass,
  )[0];

  let heading = spec.copy;
  let detail = "";
  if (fixture.skipSearch && (stepKey === "search" || stepKey === "rank")) {
    heading = spec.skipCopy;
    detail = "没有访问图库。参考就是这张预设房间照片。";
  } else if (stepKey === "style" && fixture.skipSearch) {
    heading = spec.skipCopy;
  } else if (stepKey === "fidelity" && phase === "fail") {
    detail = failed ? `第 ${failed.imageIndex} 张 ${failed.score.toFixed(2)} · ${failed.reason}` : "";
  } else if (stepKey === "fidelity" && (phase === "retry" || phase === "done")) {
    detail = retried ? `重试后 ${retried.score.toFixed(2)} · ${retried.reason}` : "全部通过。";
  } else if (stepKey === "culture" && phase === "hit") {
    detail = "草稿命中酒精器具，风险高。";
  } else if (stepKey === "culture" && phase === "regen") {
    detail = "已拦截。成片改为普通公寓里的小杯咖啡。";
  }
  if (stepKey === "generate") {
    heading = `正在生成 ${fixture.results.length} 张生活场景…`;
  }

  return (
    <section className="border border-[#ddd4c6] bg-[#fbf8f3] p-4 sm:p-5">
      <p className="font-mono text-[11px] text-[#8a5a12]">
        {String(spec.n).padStart(2, "0")} / 10 · {spec.title}
      </p>
      <h2 className="mt-2 text-2xl leading-snug sm:text-3xl">{heading}</h2>
      {detail ? <p className="mt-2 text-sm text-[#8f2d2a]">{detail}</p> : null}
      <div className="mt-4">
        {stepKey === "parse" ? <JsonBlock value={fixture.parse} /> : null}
        {stepKey === "profile" ? (
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs text-[#6e675e]">要有</p>
              <ul className="mt-2 space-y-1 text-sm leading-6">
                {fixture.profile.features.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs text-[#6e675e]">避开</p>
              <ul className="mt-2 space-y-1 text-sm leading-6">
                {fixture.profile.avoid.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2 space-y-2">
              {fixture.results[0].citations.map((source) => (
                <article key={`${source.url}-${source.claim}`} className="border border-[#ddd4c6] bg-white p-3">
                  <a href={source.url} target="_blank" rel="noreferrer" className="text-sm underline">
                    {source.title}
                  </a>
                  {source.claim ? <p className="mt-1 text-sm">{source.claim}</p> : null}
                  <p className="mt-1 text-xs leading-5 text-[#6e675e]">{source.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}
        {stepKey === "search" || stepKey === "rank" ? (
          fixture.skipSearch ? (
            fixture.ownRoom ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={fixture.ownRoom} alt="预设的自有房间" className="max-h-80 object-cover" />
            ) : null
          ) : (
            <div>
              {stepKey === "search" ? (
                <p className="mb-3 font-mono text-xs text-[#6e675e]">
                  检索式 · {fixture.searchQuery}
                  <br />
                  范围 · 演示图库，不是线上图库
                </p>
              ) : null}
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                {fixture.refs.map((item, index) => (
                  <figure key={item.id} className="rise border border-[#ddd4c6] bg-white" style={{ animationDelay: `${index * 140}ms` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.src} alt="" className="aspect-[3/4] w-full object-cover" />
                    <figcaption className="space-y-1 p-2 text-[11px] leading-4 text-[#6e675e]">
                      {stepKey === "rank" ? (
                        <span className="block font-mono text-sm text-[#1c1915]">
                          {item.score.toFixed(2)}
                        </span>
                      ) : (
                        <span className="block">参考 {index + 1}</span>
                      )}
                      {item.reasons.join(" · ")}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )
        ) : null}
        {stepKey === "style" ? (
          <div className="space-y-3">
            {fixture.skipSearch && fixture.ownRoom ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={fixture.ownRoom} alt="" className="max-h-56 object-cover" />
            ) : null}
            <JsonBlock value={fixture.style} />
          </div>
        ) : null}
        {stepKey === "culture" ? (
          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <ul className="space-y-2">
              {report.checked.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-3 border border-[#ddd4c6] bg-white px-3 py-2 text-sm">
                  <span>
                    <span className="font-mono text-[11px] text-[#6e675e]">{item.id}</span>
                    <span className="mt-0.5 block">{item.title}</span>
                    <span className="mt-0.5 block text-xs text-[#6e675e]">{item.detail}</span>
                  </span>
                  <span className={item.status === "pass" ? "text-[#1d6b4a]" : "text-[#8f2d2a]"}>
                    {item.status === "resolved" ? "已处置" : item.status === "review" ? "需复核" : "通过"}
                  </span>
                </li>
              ))}
            </ul>
            <div className="space-y-3">
              <RulesDialog />
              {phase === "hit" && fixture.blocked ? (
                <figure className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fixture.blocked.src} alt="被拦截的预设草稿" className="w-full object-cover opacity-80" />
                  <span className="absolute top-3 left-3 bg-[#8f2d2a] px-2 py-1 text-xs text-white">已拦截</span>
                </figure>
              ) : null}
              {(phase === "regen" || phase === "hit" || phase === "done") && report.sources.length > 0 ? (
                <ul className="space-y-2">
                  {report.sources.map((source) => (
                    <li key={source.url} className="text-xs leading-5">
                      <a href={source.url} target="_blank" rel="noreferrer" className="underline">
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              {(phase === "regen" || phase === "done") && report.suggestions.length > 0 ? (
                <p className="border border-[#1d6b4a] bg-[#e7f3ec] p-3 text-sm leading-6 text-[#1d6b4a]">
                  建议替换：{report.suggestions.join(" / ")}。处置后风险：低。
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
        {stepKey === "generate" ? (
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {fixture.results.map((item, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={item.id}
                src={item.src}
                alt={`场景 ${index + 1}`}
                className="rise aspect-[3/4] w-full object-cover"
                style={{ animationDelay: `${index * 160}ms` }}
              />
            ))}
          </div>
        ) : null}
        {stepKey === "fidelity" ? (
          <div className="space-y-2">
            <p className="text-xs text-[#6e675e]">阈值 {fixture.fidelity.threshold.toFixed(2)}。毛绒要保住耳朵、颜色和脸。低于阈值就重试。</p>
            {fixture.fidelityFailSrc && phase === "fail" ? (
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fixture.fidelityFailSrc} alt="未通过的毛绒稿" className="max-h-64 object-contain" />
                <figcaption className="mt-1 text-xs text-[#8f2d2a]">未通过的稿：耳朵被拉长，蕾丝领不见了，肚皮变成亮粉。</figcaption>
              </figure>
            ) : null}
            {(phase === "fail" && failed
              ? fixture.fidelity.attempts.filter(
                  (item) => !(item.imageIndex === failed.imageIndex && item.pass),
                )
              : fixture.fidelity.attempts
            ).map((item, index) => (
              <div
                key={`${item.imageIndex}-${index}`}
                className={
                  item.pass
                    ? "border border-[#1d6b4a] bg-[#e7f3ec] px-3 py-2 text-sm"
                    : "border border-[#8f2d2a] bg-[#f8e8e4] px-3 py-2 text-sm"
                }
              >
                第 {item.imageIndex} 张 · {item.score.toFixed(2)} · {item.pass ? "通过" : "未通过"}
                <span className="mt-1 block text-xs">{item.reason}</span>
              </div>
            ))}
          </div>
        ) : null}
        {stepKey === "roughen" ? (
          <p className="text-sm leading-7">
            当前粗糙度 {roughness}。0 接近原片，100 会加上颗粒、发糊、压暗和更重的压缩。
            这一步不重新检索。成片上会标 AI 生成，下载时写入
            DigitalSourceType=trainedAlgorithmicMedia，并清掉拍摄 EXIF。
          </p>
        ) : null}
        {stepKey === "caption" ? (
          <div className="space-y-3">
            <p className="text-xs text-[#6e675e]">
              {fixture.captions[channel].langLabel} · {CHANNEL_LABEL[channel]}
            </p>
            <p
              dir={fixture.captions[channel].dir}
              className="whitespace-pre-wrap text-lg leading-8"
              style={
                fixture.captions[channel].dir === "rtl"
                  ? { fontFamily: '"Noto Naskh Arabic", "Noto Sans Arabic", serif' }
                  : undefined
              }
            >
              {fixture.captions[channel].text}
            </p>
            <p className="text-sm leading-6 text-[#6e675e]">卖家对照，不发布：{fixture.captions[channel].gloss}</p>
          </div>
        ) : null}
        {stepKey === "rank" && !fixture.skipSearch ? (
          <p className="mt-3 text-xs text-[#6e675e]">
            保留 {fixture.refs.length} 张。许可：{refById(fixture, fixture.refs[0].id).license}
          </p>
        ) : null}
      </div>
    </section>
  );
}
