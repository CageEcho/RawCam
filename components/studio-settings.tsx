import { BedDouble, CheckCircle2, ChevronDown, ExternalLink, LampDesk, Sofa } from "lucide-react";
import { MARKET_LABEL, SCENE_LABEL } from "@/lib/labels";
import {
  PRESET_PRODUCTS, REFERENCE_PHOTOS, productsFor, readyReferences,
  type PresetMarket, type PresetProductId, type ReferenceId,
} from "@/lib/presets";
import { rulesFor } from "@/lib/rules";
import type { Market, ModelMode, StudioScene } from "@/lib/types";

const scenes = [
  { value: "bedroom", Icon: BedDouble },
  { value: "desk", Icon: LampDesk },
  { value: "living", Icon: Sofa },
] as const;
const models: { value: ModelMode; label: string }[] = [
  { value: "none", label: "无模特" },
  { value: "handheld", label: "手持" },
  { value: "lifestyle", label: "真人" },
];

export function StudioSettings({
  productId, market, scene, referenceId, running, canGenerate, showChecks,
  onProduct, onMarket, onReference, onGenerate,
}: {
  productId: PresetProductId;
  market: Market;
  scene: StudioScene;
  referenceId: ReferenceId | null;
  running: boolean;
  canGenerate: boolean;
  showChecks: boolean;
  onProduct: (id: PresetProductId) => void;
  onMarket: (market: Market) => void;
  onReference: (id: ReferenceId) => void;
  onGenerate: () => void;
}) {
  const references = market === "br" ? [] : readyReferences(market as PresetMarket);
  // Only finished presets are offered; Brazil stays as the knowledge-gap example.
  const markets = (Object.keys(MARKET_LABEL) as Market[]).filter((value) => value === "br" || readyReferences(value as PresetMarket).length > 0);
  const products = referenceId ? productsFor(referenceId) : (Object.keys(PRESET_PRODUCTS) as PresetProductId[]);
  const product = PRESET_PRODUCTS[productId];
  const productLabel = [product.nameEn, product.price].filter(Boolean).join(" · ");

  return (
    <aside className="studio-panel studio-settings" aria-label="场景设置">
      <fieldset className="studio-fields" disabled={running} aria-label="生成参数">
        <div className="studio-field">
          <span className="studio-field-label" id="studio-product-label">商品</span>
          <div className="studio-product-options" role="radiogroup" aria-labelledby="studio-product-label">
            {products.map((id) => PRESET_PRODUCTS[id]).map((item) => {
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={item.id === productId}
                  title={[item.nameEn, item.price].filter(Boolean).join(" · ")}
                  onClick={() => onProduct(item.id)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.thumbnail} alt="" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
          {product.url ? (
            <a className="studio-product-link" href={product.url} target="_blank" rel="noreferrer">
              {productLabel} <ExternalLink size={11} aria-hidden="true" />
            </a>
          ) : <span className="studio-product-link studio-product-link-plain">{productLabel}</span>}
        </div>
        <label className="studio-field">
          <span className="studio-field-label">目标市场</span>
          <span className="studio-select">
            <select value={market} onChange={(event) => onMarket(event.currentTarget.value as Market)}>
              {markets.map((value) => <option key={value} value={value}>{MARKET_LABEL[value]}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </span>
        </label>
        <div className="studio-field">
          <span className="studio-field-label" id="studio-scenes-label">场景</span>
          <div className="studio-scene-options" role="group" aria-labelledby="studio-scenes-label">
            {scenes.map(({ value, Icon }) => {
              const available = references.length > 0 && value === scene;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={available}
                  disabled={!available}
                  title={available ? undefined : "该市场暂未提供这个场景"}
                >
                  <Icon size={19} aria-hidden="true" />
                  {SCENE_LABEL[value]}
                </button>
              );
            })}
          </div>
        </div>
        <div className="studio-field">
          <span className="studio-field-label" id="studio-model-label">出镜方式</span>
          <div className="studio-segments" role="group" aria-labelledby="studio-model-label">
            {models.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={value === "none"}
                disabled={value !== "none"}
                title={value === "none" ? undefined : "即将支持"}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="studio-field">
          <span className="studio-field-label" id="studio-ref-label">真实参考照片</span>
          {references.length > 0 ? (
            <>
              <div className="studio-room-options" role="radiogroup" aria-labelledby="studio-ref-label">
                {references.map((id) => {
                  const reference = REFERENCE_PHOTOS[id];
                  return (
                    <button key={id} type="button" role="radio" aria-checked={id === referenceId} onClick={() => onReference(id)}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={reference.photo} alt="" />
                      <span>{reference.label}</span>
                    </button>
                  );
                })}
              </div>
              <small className="studio-field-hint">
                {referenceId ? `${REFERENCE_PHOTOS[referenceId].caption}。` : ""}
                {referenceId && REFERENCE_PHOTOS[referenceId].generated
                  ? "这张参考场景由 AI 生成，非实拍；当地真实照片收集中。"
                  : "用真实手机照片做图生图，保留它的构图、光线和随手拍的质感，只把商品换进去。"}
              </small>
            </>
          ) : (
            <small className="studio-field-hint">{MARKET_LABEL[market]}还没有收集到真实手机拍摄的参考照片。</small>
          )}
        </div>
        {showChecks && (
          <div className="studio-field">
            <span className="studio-field-label">生成后自动检查</span>
            <ul className="studio-checks">
              <li><CheckCircle2 size={14} aria-hidden="true" />商品保真：颜色、轮廓、商标，不合格自动重试</li>
              <li><CheckCircle2 size={14} aria-hidden="true" />文化风险：{MARKET_LABEL[market]} {rulesFor(market).length} 条规则</li>
              <li><CheckCircle2 size={14} aria-hidden="true" />去除拍摄信息，写入 AI 生成标识</li>
            </ul>
          </div>
        )}
      </fieldset>
      <div className="studio-settings-footer">
        <button
          className="studio-button studio-button-primary"
          type="button"
          onClick={onGenerate}
          disabled={running || !canGenerate}
        >
          {running ? "生成中…" : "生成场景图"}
        </button>
      </div>
    </aside>
  );
}
