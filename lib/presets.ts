import type { ChannelKey, ZhihuCitation, ZhihuHotspot } from "./types";
import { SNIPPETS, type Snippet } from "./zhihu.ts";

/**
 * Demo presets. The seller can only pick a product, a market and one of the real reference photos below.
 * Shots are produced offline with an image-to-image model from the reference photo and the product,
 * then dropped into `public/presets/real/`. The app itself calls no model.
 */

export type PresetProductId = "bunny" | "cat" | "dragon";
export type PresetMarket = "us" | "jp" | "me";
export type ReferenceId = "us-bed" | "jp-nook" | "jp-bedroom" | "jp-corner" | "me-living";

export interface PresetProduct {
  id: PresetProductId;
  name: string;
  nameEn: string;
  noun: string;
  /** Shop price; left out when it has not been confirmed. */
  price?: string;
  url?: string;
  thumbnail: string;
}

export interface ReferencePhoto {
  id: ReferenceId;
  market: PresetMarket;
  label: string;
  /** What makes this phone photo read as real. */
  caption: string;
  detail: string;
  photo: string;
  /** Width / height of the photo; shots keep the same framing. */
  aspect: number;
  /** Where the photo came from and under what terms. */
  credit: string;
  /** True when the scene itself was generated rather than photographed. */
  generated?: boolean;
  /** Zhihu details visible in the photo, as fractions of the image. */
  spots?: { id: string; x: number; y: number; label: string; claim: string; source: Snippet }[];
  /** A blocked draft used by the culture check, for the product shown in it. */
  alcoholDraft?: { product: PresetProductId; src: string };
}

export interface PresetShot {
  /** Phone-photo look: the product placed into the reference photo. */
  rough: string;
  /** The polished e-commerce version of the same product, for comparison. */
  polished: string;
}

const SHOP = "https://plushthis.com/products/";

export const PRESET_PRODUCTS: Record<PresetProductId, PresetProduct> = {
  bunny: {
    id: "bunny",
    name: "黑红哥特兔",
    nameEn: "Black & Red Goth Bunny",
    noun: "black goth bunny",
    thumbnail: "/presets/products/bunny.jpg",
  },
  cat: {
    id: "cat",
    name: "吸血鬼黑猫",
    nameEn: "Vampire Goth Black Cat",
    noun: "vampire goth cat",
    price: "$31.99",
    url: `${SHOP}scared-black-emo-cat-stuffed-animal`,
    thumbnail: "/presets/products/cat.png",
  },
  dragon: {
    id: "dragon",
    name: "黑粉哥特小龙",
    nameEn: "Goth Black Pink Baby Dragon",
    noun: "goth baby dragon",
    url: `${SHOP}goth-black-pink-baby-dragon-stuffed-toy`,
    thumbnail: "/presets/products/dragon.png",
  },
};

export const REFERENCE_PHOTOS: Record<ReferenceId, ReferencePhoto> = {
  "us-bed": {
    id: "us-bed",
    market: "us",
    label: "卧室 · 床头",
    caption: "铜床架、没铺平的缎面被子，玩偶靠着枕头，手机随手俯拍",
    detail: "slumped against a pillow on an unmade bed",
    photo: "/presets/real/ref-us-bed.jpg",
    aspect: 3 / 4,
    credit: "真实手机照片，来源待补充",
  },
  "jp-nook": {
    id: "jp-nook",
    market: "jp",
    label: "墙角 · 小书桌",
    caption: "墙角钉了几层搁板，只挂一层纱帘，桌面空着",
    detail: "on a tiny nook desk under DIY shelves, sheer curtain on the side",
    photo: "/presets/real/ref-jp-nook.jpg",
    aspect: 1,
    credit: "来源待确认",
  },
  "jp-bedroom": {
    id: "jp-bedroom",
    market: "jp",
    label: "卧室 · 书桌",
    caption: "书桌就挨着床，旁边是自己添的收纳柜，电线露在外面",
    detail: "on a small desk right next to the bed in a compact rental",
    photo: "/presets/real/ref-jp-bedroom.jpg",
    aspect: 1,
    credit: "来源待确认",
  },
  "jp-corner": {
    id: "jp-corner",
    market: "jp",
    label: "书桌",
    caption: "转角书桌，墙上一块木搁板，咖啡机、台历和收纳抽屉都摆在外面",
    detail: "on a corner desk with a coffee maker and a desk calendar",
    photo: "/presets/real/ref-jp-corner.jpg",
    aspect: 1,
    credit: "来源待确认",
  },
  "me-living": {
    id: "me-living",
    market: "me",
    label: "客厅 · 沙发",
    caption: "普通公寓客厅，分体空调、墙上的家庭照片，托盘里是小杯茶和咖啡壶",
    detail: "in an everyday family living room, tea glasses on the tray",
    photo: "/presets/real/ref-me-living.jpg",
    aspect: 3 / 4,
    credit: "AI 生成（seedream_5.5），非实拍",
    generated: true,
    spots: [
      { id: "ac", x: 0.56, y: 0.12, label: "分体空调", claim: "墙上的分体空调。摘录写租单间公寓要自己买空调和必需的家具。", source: SNIPPETS.dubaiStudio },
      { id: "photos", x: 0.6, y: 0.23, label: "家庭照片", claim: "墙上挂着家庭照片，是普通人家的客厅。摘录写迪拜也有大量普通人生活。", source: SNIPPETS.dubaiNotRich },
      { id: "tea", x: 0.26, y: 0.61, label: "小杯茶", claim: "托盘里是小玻璃杯和咖啡壶。摘录写当地待客用小杯子。", source: SNIPPETS.smallCup },
      { id: "no-alcohol", x: 0.4, y: 0.65, label: "没有酒", claim: "茶几上只有茶、咖啡和椰枣，没有酒和酒杯。摘录写沙特禁止任何酒精饮料。", source: SNIPPETS.saTrip },
    ],
    alcoholDraft: { product: "dragon", src: "/presets/real/me-living__alcohol.jpg" },
  },
};

export const MARKET_REFERENCES: Record<PresetMarket, ReferenceId[]> = {
  us: ["us-bed"],
  jp: ["jp-corner", "jp-nook", "jp-bedroom"],
  me: ["me-living"],
};

/** Shots that exist. Add an entry once both files are in `public/presets/real/`. */
export const PRESET_SHOTS: Partial<Record<`${PresetProductId}__${ReferenceId}`, PresetShot>> = {
  "bunny__us-bed": {
    rough: "/presets/real/bunny__us-bed__rough.jpg",
    polished: "/presets/real/bunny__us-bed__polished.jpg",
  },
  "cat__me-living": {
    rough: "/presets/real/cat__me-living__rough.jpg",
    polished: "/presets/real/cat__me-living__polished.jpg",
  },
  "dragon__me-living": {
    rough: "/presets/real/dragon__me-living__rough.jpg",
    polished: "/presets/real/dragon__me-living__polished.jpg",
  },
};

export function presetShot(product: PresetProductId, reference: ReferenceId) {
  return PRESET_SHOTS[`${product}__${reference}`];
}

/** Every finished shot, with its product and reference, in display order. */
export function finishedShots() {
  return (Object.keys(PRESET_SHOTS) as (keyof typeof PRESET_SHOTS)[]).map((key) => {
    const [product, reference] = key.split("__") as [PresetProductId, ReferenceId];
    return { key, product: PRESET_PRODUCTS[product], reference: REFERENCE_PHOTOS[reference], shot: PRESET_SHOTS[key]! };
  });
}

/** Products that have a finished shot for this reference photo. */
export function productsFor(reference: ReferenceId | null): PresetProductId[] {
  if (!reference) return [];
  return (Object.keys(PRESET_PRODUCTS) as PresetProductId[]).filter((id) => presetShot(id, reference));
}

/** Reference photos of a market that have at least one finished shot. */
export function readyReferences(market: PresetMarket): ReferenceId[] {
  return MARKET_REFERENCES[market].filter((id) => productsFor(id).length > 0);
}

/** Zhihu hotspots on the photo, in percentages of the stage (the stage keeps the photo's aspect). */
export function referenceHotspots(reference: ReferencePhoto): ZhihuHotspot[] {
  return (reference.spots ?? []).map((spot) => ({
    id: `${reference.id}-${spot.id}`,
    x: spot.x * 100,
    y: spot.y * 100,
    label: spot.label,
    excerpt: spot.source.excerpt,
    sourceTitle: spot.source.title,
    sourceUrl: spot.source.url,
  }));
}

export function referenceCitations(reference: ReferencePhoto): ZhihuCitation[] {
  return (reference.spots ?? []).map(({ source, claim }) => ({ ...source, claim }));
}

/** Expected file name for the rough shot that has not been produced yet. */
export function pendingShotFile(product: PresetProductId, reference: ReferenceId) {
  return `${product}__${reference}__rough.jpg`;
}

export function presetCaption(product: PresetProduct, reference: ReferencePhoto, channel: ChannelKey) {
  const name = product.nameEn;
  switch (channel) {
    case "tiktok":
      return {
        title: undefined,
        copyEn: `POV: ${name} found its spot, ${reference.detail}.`,
        copyZh: `第一视角：${product.name}找到了自己的位置——${reference.caption}。`,
        hashtags: ["#PlushTok", "#PlushThis", "#RoomTour"],
      };
    case "pinterest":
      return {
        title: `${name}, ${reference.detail}`,
        copyEn: `A ${product.noun} plush ${reference.detail}, just an everyday phone photo.`,
        copyZh: `${product.name}的日常一角：${reference.caption}。`,
        hashtags: ["#PlushThis", "#PlushieDecor", "#CozyRoom"],
      };
    case "meta":
      return {
        title: undefined,
        copyEn: `Meet the ${name}, ${reference.detail}. Now at PlushThis.`,
        copyZh: `认识一下${product.name}：${reference.caption}。PlushThis 有售。`,
        hashtags: [],
      };
  }
}
