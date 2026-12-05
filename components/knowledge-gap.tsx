"use client";

import { useState } from "react";
import { BRAZIL_ASK_BODY, BRAZIL_ASK_TITLE, BRAZIL_ASK_URL, SNIPPETS } from "@/lib/zhihu";
import { Button } from "./ui/button";

export function KnowledgeGap() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  async function ask() {
    const text = `${BRAZIL_ASK_TITLE}\n\n${BRAZIL_ASK_BODY}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
    window.open(BRAZIL_ASK_URL, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="space-y-4 border border-[#8a5a12] bg-[#fbf8f3] p-5">
      <p className="font-mono text-[11px] text-[#8a5a12]">F25 · 知识缺口</p>
      <h2 className="text-2xl">巴西还不够做场景档案</h2>
      <p className="max-w-2xl text-sm leading-7 text-[#6e675e]">
        公开摘录里有气候和朝向，没有家具、地面、百叶或桌上杂物的清单。所以这里不生成图，也不假装有一份巴西客厅档案。
      </p>
      <article className="border border-[#ddd4c6] bg-white p-3">
        <p className="text-[11px] text-[#6e675e]">搜索摘要，不是全文</p>
        <a
          href={SNIPPETS.brazil.url}
          target="_blank"
          rel="noreferrer"
          className="mt-1 block text-sm underline"
        >
          {SNIPPETS.brazil.title}
        </a>
        <p className="mt-2 text-xs leading-5 text-[#6e675e]">{SNIPPETS.brazil.excerpt}</p>
      </article>
      <div className="border border-[#ddd4c6] bg-white p-3">
        <p className="text-xs text-[#6e675e]">将复制到剪贴板的标题</p>
        <p className="mt-1 text-sm">{BRAZIL_ASK_TITLE}</p>
        <p className="mt-3 text-xs text-[#6e675e]">正文</p>
        <p className="mt-1 whitespace-pre-wrap text-sm leading-6">{BRAZIL_ASK_BODY}</p>
      </div>
      <Button type="button" onClick={ask}>
        打开知乎提问页
      </Button>
      <p className="text-xs leading-5 text-[#6e675e]">
        会打开 {BRAZIL_ASK_URL}，并把标题和正文放进剪贴板，方便粘贴。不会调用发布接口，也不会把图发到知乎。
        {copied ? " 标题和正文已复制。" : ""}
        {copyFailed ? " 剪贴板没有写成，请从上面手动复制。" : ""}
      </p>
    </section>
  );
}
