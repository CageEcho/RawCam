import { ArrowRight, BookOpen, Camera, ScanEye, ShieldCheck, Sparkles, UserX } from "lucide-react";
import Link from "next/link";
import { MARKET_LABEL } from "@/lib/labels";
import { PRESET_SHOTS, REFERENCE_PHOTOS, finishedShots, referenceCitations } from "@/lib/presets";
import { SNIPPETS } from "@/lib/zhihu";
import { Compare } from "./compare";

const hero = PRESET_SHOTS["bunny__us-bed"]!;
const heroReference = REFERENCE_PHOTOS["us-bed"];
const meReference = REFERENCE_PHOTOS["me-living"];
const meShot = PRESET_SHOTS["dragon__me-living"];

const pains = [
  {
    Icon: UserX,
    title: "海外用户反感 AI 图",
    body: "海外对 AI 的抵触远高于国内。图越精致，越容易被一眼认成 AI，广告和社媒的可信度跟着下降。",
  },
  {
    Icon: Sparkles,
    title: "精修图也被当成假的",
    body: "哪怕是真实拍摄，打光太完美、房间太干净，也会被怀疑。随手拍的生活照反而转化更好。",
  },
  {
    Icon: Camera,
    title: "商家拍不出当地实拍",
    body: "没有海外场地，请外模成本高、流程长，更难拍出当地人家里真实的样子。",
  },
];

const steps = [
  { n: "01", title: "选商品和目标市场", body: "上传商品图，选美国、日本或中东。" },
  { n: "02", title: "挑一张当地真实照片", body: "按知乎上海外用户描述的真实生活，挑出当地人家里随手拍的照片做参考。" },
  { n: "03", title: "图生图，只把商品放进去", body: "保留参考照片的构图、光线和手机质感，生成后自动检查商品保真和文化风险。" },
];

export function Landing() {
  const cases = finishedShots();
  const citations = meReference ? referenceCitations(meReference).slice(0, 3) : [];

  return (
    <div className="lp">
      <header className="lp-nav">
        <div className="lp-wrap lp-nav-inner">
          <Link href="/" className="lp-brand">
            <span className="studio-brand-symbol" aria-hidden="true" />
            <strong>RawCam 粗糙相机</strong>
          </Link>
          <nav aria-label="页面导航">
            <a href="#how">工作原理</a>
            <a href="#zhihu">知乎档案</a>
            <a href="#culture">文化审查</a>
            <a href="#cases">案例</a>
          </nav>
          <Link href="/studio" className="studio-button studio-button-primary lp-cta-small">
            开始制作 <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main>
        <section className="lp-hero">
          <div className="lp-wrap lp-hero-grid">
            <div className="lp-hero-copy">
              <p className="lp-eyebrow">知乎黑客松 S3 · AI × 出海</p>
              <h1>商品是真的，<br />场景也该是真的。</h1>
              <p className="lp-lead">
                RawCam 把出海商家的商品放进<strong>当地人家里的真实手机照片</strong>里。
                不是更精致，而是更可信：海外用户看到的是一张随手拍，而不是又一张 AI 广告图。
              </p>
              <div className="lp-actions">
                <Link href="/studio" className="studio-button studio-button-primary lp-cta">
                  开始制作 <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a href="#cases" className="studio-button lp-cta-ghost">看案例</a>
              </div>
              <ul className="lp-proof">
                <li><BookOpen size={15} aria-hidden="true" />场景细节来自知乎海外用户的真实经验</li>
                <li><ShieldCheck size={15} aria-hidden="true" />自动检查商品保真与文化风险</li>
                <li><ScanEye size={15} aria-hidden="true" />图片写入 AI 生成标识，不做虚假评价</li>
              </ul>
            </div>
            <div className="lp-hero-visual">
              <div className="lp-compare">
                <Compare polished={hero.polished} raw={hero.rough} amount={0} aspect={3 / 4} leftLabel="精修图" rightLabel="RawCam" />
                <figure className="studio-reference-inset">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroReference.photo} alt="参考原图：真实手机照片" />
                  <figcaption>参考原图</figcaption>
                </figure>
              </div>
              <p className="lp-caption">拖动中间的分隔线：左边是常见的精修电商图，右边是 RawCam 照着真实照片生成的随手拍。</p>
            </div>
          </div>
        </section>

        <section className="lp-section">
          <div className="lp-wrap">
            <h2>为什么越精致，越卖不动</h2>
            <div className="lp-cards">
              {pains.map(({ Icon, title, body }) => (
                <article key={title} className="lp-card">
                  <Icon size={22} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-alt" id="how">
          <div className="lp-wrap">
            <h2>三步做出一张「像真人拍的」商品图</h2>
            <ol className="lp-steps">
              {steps.map((step) => (
                <li key={step.n}>
                  <span>{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lp-section" id="zhihu">
          <div className="lp-wrap lp-split">
            <div>
              <h2>AI 想象的国外，和当地人真实的家不一样</h2>
              <p className="lp-lead">
                通用模型画出来的「美国卧室」「迪拜客厅」往往是样板间和刻板印象。RawCam 用知乎开放接口检索海外华人、
                留学生、外贸人的真实分享，整理成各市场的<strong>场景档案</strong>和<strong>文化规则</strong>，
                每个画面细节都能追溯到原回答。
              </p>
              <p className="lp-note">知乎上的海外经验内容第一次直接服务出海商家；每张图附原回答链接，把流量带回社区。</p>
            </div>
            <div className="lp-citations">
              {citations.map((item) => (
                <article key={item.claim} className="studio-channel studio-zhihu-source">
                  <span className="studio-zhihu-badge">知乎 · 搜索摘要</span>
                  <p className="studio-zhihu-claim">{item.claim}</p>
                  <a href={item.url} target="_blank" rel="noreferrer">{item.title}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {meShot && meReference.alcoholDraft && (
          <section className="lp-section lp-section-alt" id="culture">
            <div className="lp-wrap lp-split">
              <div>
                <h2>发出去之前，先过一遍文化审查</h2>
                <p className="lp-lead">
                  同一张中东客厅图，草稿里茶几上出现了红酒杯。RawCam 按中东文化规则拦下，只保留小杯茶和椰枣。
                </p>
                <blockquote className="lp-quote">
                  「{SNIPPETS.saTrip.excerpt.slice(0, 46)}……」
                  <a href={SNIPPETS.saTrip.url} target="_blank" rel="noreferrer">—— 知乎 · {SNIPPETS.saTrip.title}</a>
                </blockquote>
              </div>
              <div className="lp-culture">
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={meReference.alcoholDraft.src} alt="草稿：茶几上出现红酒杯" />
                  <figcaption><span className="studio-stamp">已拦截 · 涉酒禁忌</span>草稿</figcaption>
                </figure>
                <ArrowRight size={22} aria-hidden="true" />
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={meShot.rough} alt="合规成片：只有小杯茶和椰枣" />
                  <figcaption><span className="studio-stamp studio-stamp-pass">通过</span>合规成片</figcaption>
                </figure>
              </div>
            </div>
          </section>
        )}

        <section className="lp-section" id="cases">
          <div className="lp-wrap">
            <h2>案例：PlushThis 毛绒玩具</h2>
            <p className="lp-lead">PlushThis 是一家面向海外的哥特风毛绒玩具店。下面每一组都是同一个商品的精修图与 RawCam 图。</p>
            <div className="lp-gallery">
              {cases.map(({ key, product, reference, shot }) => (
                <figure key={key} className="lp-case">
                  <div className="lp-case-pair">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={shot.polished} alt={`${product.name} 精修图`} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={shot.rough} alt={`${product.name} RawCam 图`} />
                  </div>
                  <figcaption>
                    <strong>{product.name}</strong>
                    <span>{MARKET_LABEL[reference.market]} · {reference.label}{reference.generated ? " · 参考场景为 AI 生成" : ""}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="lp-actions lp-actions-center">
              <Link href="/studio" className="studio-button studio-button-primary lp-cta">
                去工作台试试 <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-wrap">
          <p>RawCam 粗糙相机 · 知乎黑客松 S3 湾区共创季 · AI × 出海赛道</p>
          <p>所有生成图都写入 AI 生成标识。本产品只做生活场景素材，不做买家评价或晒单。</p>
        </div>
      </footer>
    </div>
  );
}
