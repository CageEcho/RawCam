import type { Channel, Market, Scene } from "./types";

export const MARKET_LABEL: Record<Market, string> = {
  us: "美国",
  jp: "日本",
  me: "中东",
  br: "巴西",
};

export const SCENE_LABEL: Record<Scene, string> = {
  bedroom: "卧室",
  living: "客厅",
  desk: "书桌",
  outdoor: "户外",
};

export const CHANNEL_NAME: Record<Channel, string> = {
  tiktok: "TikTok",
  meta: "Meta",
  pinterest: "Pinterest",
};
