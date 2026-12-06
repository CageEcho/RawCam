import { BedDouble, ChevronDown, ImagePlus, LampDesk, Sofa } from "lucide-react";
import { CHANNEL_NAME, MARKET_LABEL, SCENE_LABEL } from "@/lib/labels";
import type { ChannelKey, Market, ModelMode, StudioScene } from "@/lib/types";
import { StudioChannelMark } from "./studio-channel-mark";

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
const channels: ChannelKey[] = ["tiktok", "pinterest", "meta"];

export function StudioSettings({
  productName, thumbnail, upload, market, scene, model, enabledChannels,
  sceneFallback, modelFallback, running, hasProfile, onUpload, onMarket,
  onScene, onModel, onChannel, onGenerate,
}: {
  productName: string;
  thumbnail?: string;
  upload?: { name: string; alternatePreset?: string };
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
    <aside className="studio-panel studio-settings" aria-label="场景设置">
      <fieldset className="studio-fields" disabled={running} aria-label="生成参数">
        <div className="studio-field">
          <label className="studio-field-label" htmlFor="studio-upload">Product Image</label>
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
                <img src={thumbnail} alt={upload?.name ?? productName} />
              ) : <ImagePlus size={23} aria-hidden="true" />}
            </span>
            <span className="studio-upload-name" title={upload?.name}>{upload?.name ?? "Upload Image"}</span>
          </label>
          {upload?.alternatePreset && <small className="studio-field-note">成片使用{upload.alternatePreset}预设</small>}
        </div>
        <label className="studio-field">
          <span className="studio-field-label">Market</span>
          <span className="studio-select">
            <select value={market} onChange={(event) => onMarket(event.currentTarget.value as Market)}>
              {Object.entries(MARKET_LABEL).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </span>
        </label>
        <div className="studio-field">
          <span className="studio-field-label" id="studio-scenes-label">Scene</span>
          <div className="studio-scene-options" role="group" aria-labelledby="studio-scenes-label">
            {scenes.map(({ value, Icon }) => (
              <button key={value} type="button" aria-pressed={scene === value} onClick={() => onScene(value)}>
                <Icon size={19} aria-hidden="true" />
                {SCENE_LABEL[value]}
              </button>
            ))}
          </div>
          {sceneFallback && <small className="studio-field-note">使用{SCENE_LABEL[sceneFallback]}预设</small>}
        </div>
        <div className="studio-field">
          <span className="studio-field-label" id="studio-model-label">Model</span>
          <div className="studio-segments" role="group" aria-labelledby="studio-model-label">
            {models.map(({ value, label }) => (
              <button key={value} type="button" aria-pressed={value === model} onClick={() => onModel(value)}>
                {label}
              </button>
            ))}
          </div>
          {modelFallback && <small className="studio-field-note" role="status">使用默认成片</small>}
        </div>
        <div className="studio-field">
          <span className="studio-field-label" id="studio-channels-label">Channel</span>
          <div className="studio-channel-options" role="group" aria-labelledby="studio-channels-label">
            {channels.map((channel) => (
              <button key={channel} type="button" aria-pressed={enabledChannels.includes(channel)} onClick={() => onChannel(channel)}>
                <StudioChannelMark channel={channel} />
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
          {running ? "生成中…" : "Generate"}
        </button>
      </div>
    </aside>
  );
}
