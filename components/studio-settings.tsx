import { ChevronDown, CircleHelp, Clapperboard, ImagePlus, LayoutGrid, MapPin, Sparkles, UserRound } from "lucide-react";
import { CHANNEL_NAME, MARKET_LABEL, SCENE_LABEL } from "@/lib/labels";
import type { ChannelKey, Market, ModelMode, StudioScene } from "@/lib/types";

const scenes: StudioScene[] = ["bedroom", "desk", "living"];
const models: { value: ModelMode; label: string }[] = [
  { value: "none", label: "无模特" },
  { value: "handheld", label: "手持" },
  { value: "lifestyle", label: "真人出镜" },
];
const channels: ChannelKey[] = ["tiktok", "pinterest", "meta"];

export function StudioSettings({
  productName, thumbnail, upload, market, scene, model, enabledChannels,
  sceneFallback, modelFallback, running, hasProfile, onUpload, onMarket,
  onScene, onModel, onChannel, onGenerate,
}: {
  productName: string;
  thumbnail?: string;
  upload?: { name: string; caption: string };
  market: Market;
  scene: StudioScene;
  model: ModelMode;
  enabledChannels: readonly ChannelKey[];
  sceneFallback?: StudioScene;
  modelFallback: boolean;
  running: boolean;
  hasProfile: boolean;
  onUpload: (file: File) => void;
  onMarket: (market: Market) => void;
  onScene: (scene: StudioScene) => void;
  onModel: (mode: ModelMode) => void;
  onChannel: (channel: ChannelKey) => void;
  onGenerate: () => void;
}) {
  return (
    <aside className="studio-panel studio-settings" aria-labelledby="studio-settings-title">
      <div className="studio-panel-heading">
        <LayoutGrid size={17} aria-hidden="true" />
        <h2 id="studio-settings-title">场景设置</h2>
      </div>
      <fieldset className="studio-fields" disabled={running} aria-label="生成参数">
        <div className="studio-field">
          <label className="studio-field-label" htmlFor="studio-upload">
            <ImagePlus size={14} aria-hidden="true" /> 商品图 <span>Product Image</span>
          </label>
          <label className="studio-upload">
            <input
              id="studio-upload"
              className="studio-visually-hidden"
              aria-label="上传本地商品图"
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                if (file) onUpload(file);
                event.currentTarget.value = "";
              }}
            />
            <span className="studio-thumbnail">
              {thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={thumbnail} alt="当前商品缩略图" />
              ) : <ImagePlus size={23} aria-hidden="true" />}
            </span>
            <span className="studio-upload-copy">
              <strong title={upload?.name ?? productName}>{upload?.name ?? productName}</strong>
              <span>{upload?.caption ?? "选择本地图片"}</span>
            </span>
          </label>
        </div>
        <label className="studio-field">
          <span className="studio-field-label"><MapPin size={14} aria-hidden="true" /> 目标市场 <span>Market</span></span>
          <span className="studio-select">
            <select value={market} onChange={(event) => onMarket(event.currentTarget.value as Market)}>
              {Object.entries(MARKET_LABEL).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </span>
        </label>
        <label className="studio-field">
          <span className="studio-field-label"><Clapperboard size={14} aria-hidden="true" /> 具体场景 <span>Scene</span></span>
          <span className="studio-select">
            <select value={scene} onChange={(event) => onScene(event.currentTarget.value as StudioScene)}>
              {scenes.map((item) => <option key={item} value={item}>{SCENE_LABEL[item]}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </span>
          {sceneFallback && (
            <small className="studio-field-note">
              <CircleHelp size={13} aria-hidden="true" /> 当前使用{SCENE_LABEL[sceneFallback]}预设素材。
            </small>
          )}
        </label>
        <div className="studio-field">
          <span className="studio-field-label" id="studio-model-label">
            <UserRound size={14} aria-hidden="true" /> 人物出镜 <span>Model</span>
          </span>
          <div className="studio-segments" role="group" aria-labelledby="studio-model-label">
            {models.map(({ value, label }) => (
              <button key={value} type="button" aria-pressed={value === model} onClick={() => onModel(value)}>
                {label}
              </button>
            ))}
          </div>
          {modelFallback && (
            <small className="studio-field-note" role="status">
              <CircleHelp size={13} aria-hidden="true" /> 缺少该模式的素材，已使用默认成片。
            </small>
          )}
        </div>
        <div className="studio-field">
          <span className="studio-field-label" id="studio-channels-label">投放渠道 <span>Channel</span></span>
          <div className="studio-channel-options" role="group" aria-labelledby="studio-channels-label">
            {channels.map((channel) => (
              <button key={channel} type="button" aria-pressed={enabledChannels.includes(channel)} onClick={() => onChannel(channel)}>
                {CHANNEL_NAME[channel]}
              </button>
            ))}
          </div>
        </div>
      </fieldset>
      <div className="studio-settings-footer">
        <button
          className="studio-button studio-button-primary"
          type="button"
          onClick={onGenerate}
          disabled={running || !hasProfile}
        >
          <Sparkles size={17} aria-hidden="true" /> {running ? "生成中…" : "Generate（生成）"}
        </button>
      </div>
    </aside>
  );
}
