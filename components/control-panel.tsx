"use client";

import { PRODUCTS, PRODUCT_ORDER } from "@/lib/cases";
import { CHANNEL_NAME, MARKET_LABEL, SCENE_LABEL } from "@/lib/labels";
import { resolveCase } from "@/lib/resolve";
import type { Channel, Market, ProductId, Scene } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";

function Segment<T extends string>({
  label,
  value,
  onChange,
  options,
  disabled,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string; disabled?: boolean; hint?: string }[];
  disabled?: boolean;
}) {
  return (
    <fieldset disabled={disabled} className="space-y-2">
      <legend className="text-xs text-[#6e675e]">{label}</legend>
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            disabled={option.disabled}
            aria-pressed={value === option.value}
            title={option.hint}
            onClick={() => onChange(option.value)}
            className={cn(
              "border px-1 py-2 text-sm",
              value === option.value
                ? "border-[#1c1915] bg-[#1c1915] text-[#fbf8f3]"
                : "border-[#ddd4c6] bg-white",
              option.disabled && "cursor-not-allowed opacity-40",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ControlPanel({
  productId,
  market,
  scene,
  channel,
  roughness,
  ownPhoto,
  pace,
  note,
  uploadThumbs,
  sceneThumb,
  running,
  onProduct,
  onMarket,
  onScene,
  onChannel,
  onRoughness,
  onOwnPhoto,
  onPace,
  onProductFiles,
  onSceneFile,
  gap,
  onGenerate,
  onStop,
}: {
  productId: ProductId;
  market: Market;
  scene: Scene;
  channel: Channel;
  roughness: number;
  ownPhoto: boolean;
  pace: "talk" | "fast";
  note: string | null;
  uploadThumbs: string[];
  sceneThumb: string | null;
  running: boolean;
  onProduct: (id: ProductId) => void;
  onMarket: (value: Market) => void;
  onScene: (value: Scene) => void;
  onChannel: (value: Channel) => void;
  onRoughness: (value: number) => void;
  onOwnPhoto: (value: boolean) => void;
  onPace: (value: "talk" | "fast") => void;
  onProductFiles: (files: FileList | null) => void;
  onSceneFile: (file: File | null) => void;
  gap: boolean;
  onGenerate: () => void;
  onStop: () => void;
}) {
  const resolved = resolveCase({ productId, market, scene, ownPhoto });
  const product = PRODUCTS[productId];

  return (
    <aside className="space-y-6 border-[#ddd4c6] bg-[#f7f3ec] p-4 lg:border-r lg:p-5">
      <section className="space-y-3">
        <h2 className="text-xs text-[#6e675e]">商品 · 1 到 3 张</h2>
        <div className="space-y-2">
          {PRODUCT_ORDER.map((id) => {
            const item = PRODUCTS[id];
            const selected = id === productId;
            return (
              <button
                key={id}
                type="button"
                disabled={running}
                onClick={() => onProduct(id)}
                className={cn(
                  "flex w-full gap-3 border p-2 text-left",
                  selected ? "border-[#1c1915] bg-white" : "border-[#ddd4c6] bg-[#fbf8f3]",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.images[0].src}
                  alt=""
                  className="size-16 shrink-0 object-cover"
                />
                <span>
                  <span className="block text-sm">{item.name}</span>
                  <span className="mt-1 block text-xs leading-5 text-[#6e675e]">
                    {item.category}
                    <br />
                    {item.summary}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <label className="block cursor-pointer border border-dashed border-[#cfc6b8] bg-white px-3 py-3 text-sm text-[#6e675e]">
          或上传商品图，按文件名映射到预设
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            disabled={running}
            onChange={(event) => {
              onProductFiles(event.target.files);
              event.target.value = "";
            }}
          />
        </label>
        {uploadThumbs.length > 0 ? (
          <div className="flex gap-2">
            {uploadThumbs.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="本地上传预览" className="size-14 object-cover" />
            ))}
          </div>
        ) : (
          <div className="flex gap-2">
            {product.images.map((image) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={image.src}
                src={image.src}
                alt={image.label}
                className="size-14 border border-[#ddd4c6] bg-white object-cover"
              />
            ))}
            <span className="self-center text-xs text-[#6e675e]">白底图仅作对照，不送出浏览器</span>
          </div>
        )}
      </section>

      <Segment
        label="市场"
        value={market}
        onChange={onMarket}
        disabled={running}
        options={(Object.keys(MARKET_LABEL) as Market[]).map((id) => ({
          value: id,
          label: MARKET_LABEL[id],
        }))}
      />
      <Segment
        label="场景"
        value={scene}
        onChange={onScene}
        disabled={running}
        options={(Object.keys(SCENE_LABEL) as Scene[]).map((id) => ({
          value: id,
          label: SCENE_LABEL[id],
        }))}
      />
      <fieldset disabled={running} className="space-y-2">
        <legend className="text-xs text-[#6e675e]">人物</legend>
        <div className="grid grid-cols-2 gap-1">
          <button type="button" aria-pressed="true" className="border border-[#1c1915] bg-[#1c1915] px-2 py-2 text-sm text-[#fbf8f3]">
            无人出镜
          </button>
          <button
            type="button"
            disabled
            className="cursor-not-allowed border border-[#ddd4c6] bg-white px-2 py-2 text-sm opacity-40"
            title="本期演示只有无人场景"
          >
            有人出镜
          </button>
        </div>
        <p className="text-xs leading-5 text-[#6e675e]">
          演示固定无人，避免肖像和着装风险。不提供买家秀或开箱。
        </p>
      </fieldset>
      <Segment
        label="渠道"
        value={channel}
        onChange={onChannel}
        disabled={running}
        options={(Object.keys(CHANNEL_NAME) as Channel[]).map((id) => ({
          value: id,
          label: CHANNEL_NAME[id],
        }))}
      />

      <div className="space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-xs text-[#6e675e]">粗糙度</span>
          <span className="font-mono text-sm">{roughness}</span>
        </div>
        <Slider
          min={0}
          max={100}
          step={1}
          value={[roughness]}
          disabled={running}
          onValueChange={(value) => onRoughness(value[0] ?? 0)}
        />
        <div className="flex justify-between text-[11px] text-[#6e675e]">
          <span>0 较干净</span>
          <span>100 夜拍糊</span>
        </div>
      </div>

      <fieldset disabled={running} className="space-y-2 border border-[#ddd4c6] bg-white p-3">
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            className="mt-1"
            checked={ownPhoto}
            onChange={(event) => onOwnPhoto(event.target.checked)}
          />
          <span>
            使用我的场景照片
            <span className="mt-1 block text-xs leading-5 text-[#6e675e]">
              跳过第 3、4 步检索，改走预设房间。
            </span>
          </span>
        </label>
        <label className="block cursor-pointer border border-dashed border-[#cfc6b8] px-3 py-2 text-xs text-[#6e675e]">
          上传一张房间照片（仍会换成预设）
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              onSceneFile(event.target.files?.[0] ?? null);
              event.target.value = "";
            }}
          />
        </label>
        {sceneThumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={sceneThumb} alt="你选择的场景照片" className="h-24 w-full object-cover" />
        ) : null}
      </fieldset>

      <Segment
        label="讲解节奏"
        value={pace}
        onChange={onPace}
        disabled={running}
        options={[
          { value: "talk", label: "讲解" },
          { value: "fast", label: "快进" },
        ]}
      />

      {note ? <p className="text-xs leading-5 text-[#8a5a12]">{note}</p> : null}
      {resolved.note ? <p className="text-xs leading-5 text-[#6e675e]">{resolved.note}</p> : null}

      {running ? (
        <Button type="button" variant="outline" className="w-full" onClick={onStop}>
          停止这一次
        </Button>
      ) : (
        <Button type="button" size="lg" className="w-full" disabled={gap} onClick={onGenerate}>
          {gap ? "巴西没有档案" : "生成场景图"}
        </Button>
      )}
      <p className="text-[11px] leading-5 text-[#6e675e]">
        不会发布到知乎。没有模型接口。成片、审查和文案都是仓库里的预设。
      </p>
    </aside>
  );
}
