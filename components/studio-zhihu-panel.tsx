import { ArrowUpRight, BookOpen } from "lucide-react";
import { CASES } from "@/lib/cases";
import type { StudioCaseConfig } from "@/lib/types";

export function StudioZhihuPanel({ fixture }: { fixture: StudioCaseConfig }) {
  const profile = fixture.hasProfile ? CASES[fixture.id].profile : null;

  return (
    <aside className="studio-panel studio-previews" aria-labelledby="studio-zhihu-title">
      <div className="studio-panel-heading studio-previews-heading">
        <h2 id="studio-zhihu-title">知乎参考</h2>
      </div>
      <div className="studio-preview-list">
        {fixture.hasProfile && profile ? (
          <>
            <section className="studio-channel studio-zhihu-profile" aria-label="场景档案">
              <h3 className="studio-zhihu-subtitle">场景档案</h3>
              <p className="studio-zhihu-label">要有</p>
              <ul className="studio-zhihu-tags">
                {profile.features.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="studio-zhihu-label">避开</p>
              <ul className="studio-zhihu-tags" data-tone="avoid">
                {profile.avoid.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <h3 className="studio-zhihu-subtitle studio-zhihu-count">
              <BookOpen size={13} aria-hidden="true" /> {fixture.sources.length} 条知乎出处
            </h3>
            {fixture.sources.map((source, index) => (
              <article key={`${source.url}-${index}`} className="studio-channel studio-zhihu-source">
                <span className="studio-zhihu-badge" data-weak={source.excerptStatus !== "search_snippet"}>
                  {source.excerptStatus === "search_snippet" ? "搜索摘要" : "只有题面"}
                </span>
                {source.claim && <p className="studio-zhihu-claim">这张图：{source.claim}</p>}
                {source.excerptStatus === "search_snippet" && (
                  <blockquote cite={source.url}>{source.excerpt}</blockquote>
                )}
                <a href={source.url} target="_blank" rel="noreferrer">
                  <span>{source.title}</span><ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
            <p className="studio-previews-empty">摘录来自知乎搜索摘要，不是回答全文。</p>
          </>
        ) : (
          <p className="studio-previews-empty">知乎上还没有足够的「{fixture.tabLabel}」内容，可以用中间的按钮去知乎提问。</p>
        )}
      </div>
    </aside>
  );
}
