import type { ZhihuCitation } from "@/lib/types";
import { Badge } from "./ui/badge";

export function ZhihuList({ items }: { items: ZhihuCitation[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <article key={`${item.url}-${item.claim}`} className="border border-[#ddd4c6] bg-white p-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={item.excerptStatus === "search_snippet" ? "paper" : "warn"}>
              {item.excerptStatus === "search_snippet" ? "搜索摘要" : "只有题面"}
            </Badge>
            <span className="text-[11px] text-[#6e675e]">知乎页面返回 403，这里不是全文</span>
          </div>
          <a href={item.url} target="_blank" rel="noreferrer" className="mt-2 block text-sm underline">
            {item.title}
          </a>
          {item.claim ? (
            <p className="mt-2 text-sm leading-6">这张图：{item.claim}</p>
          ) : (
            <p className="mt-2 text-sm leading-6 text-[#8a5a12]">
              这条摘录不描述这张画面，只说明它在档案里，但不能拿来解释你看见的东西。
            </p>
          )}
          {item.excerptStatus === "search_snippet_title_only" ? (
            <p className="mt-1 text-xs leading-5 text-[#6e675e]">摘录太弱，不引用正文。</p>
          ) : (
            <p className="mt-1 text-xs leading-5 text-[#6e675e]">{item.excerpt}</p>
          )}
        </article>
      ))}
    </div>
  );
}
