"use client";

import { ArrowUpRight, BookOpen, FileSearch, Users } from "lucide-react";
import { useState } from "react";
import { copyText, copyTextSynchronously } from "@/lib/clipboard";
import { STUDIO_GAP_QUESTION } from "@/lib/cases";

export function KnowledgeGap({
  waitingSellersCount,
  onToast,
}: {
  waitingSellersCount: number;
  onToast: (message: string, isError?: boolean) => void;
}) {
  const [copyFailed, setCopyFailed] = useState(false);
  const question = `${STUDIO_GAP_QUESTION.title}\n\n${STUDIO_GAP_QUESTION.body}`;

  async function ask() {
    const copy = copyTextSynchronously(question) ? Promise.resolve() : copyText(question);
    window.open(STUDIO_GAP_QUESTION.url, "_blank", "noopener,noreferrer");
    try {
      await copy;
      setCopyFailed(false);
      onToast("已复制问题内容，请在新页面粘贴发布");
    } catch {
      setCopyFailed(true);
      onToast("未能写入剪贴板，请手动复制预填问题", true);
    }
  }

  return (
    <section className="studio-gap" aria-labelledby="studio-gap-heading">
      <span className="studio-gap-symbol" aria-hidden="true"><FileSearch size={31} strokeWidth={1.65} /></span>
      <h2 id="studio-gap-heading">巴西市场实景档案不足，暂不盲目生成</h2>
      <p>为避免生成刻板印象样板间，系统已拦截本次生成。</p>
      <div className="studio-community">
        <Users size={16} aria-hidden="true" />
        <span>当前已有 <strong>{waitingSellersCount} 位</strong>出海卖家订阅巴西客厅实景档案。</span>
        <span className="studio-demo-count">演示数据</span>
      </div>
      <button type="button" className="studio-button studio-button-primary studio-gap-action" onClick={() => void ask()}>
        打开知乎提问页（复制预填问题）<ArrowUpRight size={16} aria-hidden="true" />
      </button>
      <small className="studio-gap-hint">在打开的知乎首页选择「提问」，再粘贴问题内容。</small>
      <a className="studio-gap-source" href={STUDIO_GAP_QUESTION.source.url} target="_blank" rel="noreferrer">
        <BookOpen aria-hidden="true" size={14} /> 查看现有的知乎生活摘录 <ArrowUpRight aria-hidden="true" size={13} />
      </a>
      {copyFailed && <textarea className="studio-question" aria-label="预填问题" readOnly value={question} rows={6} />}
    </section>
  );
}
