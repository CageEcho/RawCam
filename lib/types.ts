export type Market = "us" | "jp" | "me" | "br";
export type Scene = "bedroom" | "living" | "desk" | "outdoor";
export type Channel = "tiktok" | "meta" | "pinterest";
export type ProductId = "rabbit" | "cat" | "puff";
export type CaseId = "us-bedroom" | "jp-desk" | "me-living" | "own-room" | "us-yard";

export type ChannelKey = Channel;
export type ModelMode = "none" | "handheld" | "lifestyle";
export type StudioScene = Exclude<Scene, "outdoor">;
export type StudioPhotoId = "us-bedroom" | "jp-desk" | "me-living";
export type StudioCaseId = StudioPhotoId | "br-gap";

export interface ZhihuHotspot {
  id: string;
  /** Coordinates within the landscape comparison crop, as percentages. */
  x: number;
  y: number;
  label: string;
  excerpt: string;
  sourceTitle: string;
  sourceUrl: string;
}

export interface ChannelPreview {
  platform: ChannelKey;
  aspectRatio: "9/16" | "2/3" | "1/1";
  title?: string;
  copyEn: string;
  copyZh: string;
  hashtags: string[];
  highlightedTerms: { term: string; zhNote: string }[];
}

export interface StudioPhotoCase {
  id: StudioPhotoId;
  tabLabel: string;
  titleEn: string;
  productId: ProductId;
  productName: string;
  market: Exclude<Market, "br">;
  scene: StudioScene;
  hasProfile: true;
  images: {
    base: string;
    aiStereotype: string;
    byModel?: Partial<Record<ModelMode, string>>;
    blockedDraft?: string;
  };
  sources: ZhihuCitation[];
  hotspots: ZhihuHotspot[];
  previews: ChannelPreview[];
}

export interface StudioGapCase {
  id: "br-gap";
  tabLabel: string;
  titleEn: string;
  productId: null;
  productName: string;
  market: "br";
  scene: "living";
  hasProfile: false;
  waitingSellersCount: number;
  images: null;
  hotspots: [];
  previews: [];
}

export type StudioCaseConfig = StudioPhotoCase | StudioGapCase;

export type StepKey =
  | "parse"
  | "profile"
  | "search"
  | "rank"
  | "style"
  | "culture"
  | "generate"
  | "fidelity"
  | "roughen"
  | "caption";

export type ExcerptStatus = "search_snippet" | "search_snippet_title_only";

export type ZhihuCitation = {
  title: string;
  url: string;
  excerpt: string;
  excerptStatus: ExcerptStatus;
  /** Visible detail this link may explain. Empty means the snippet is on file but does not describe this picture. */
  claim: string;
};

export type RefPhoto = {
  id: string;
  src: string;
  score: number;
  license: string;
  source: string;
  reasons: string[];
};

export type Caption = {
  lang: string;
  langLabel: string;
  dir: "ltr" | "rtl";
  text: string;
  gloss: string;
};

export type FidelityAttempt = {
  imageIndex: number;
  score: number;
  pass: boolean;
  reason: string;
};

export type ResultImage = {
  id: string;
  src: string;
  refId: string;
  citations: ZhihuCitation[];
};

export type StereotypeImage = {
  id: string;
  src: string;
  note: string;
};

export type Product = {
  id: ProductId;
  name: string;
  nameEn: string;
  category: string;
  summary: string;
  market: Market;
  scene: Scene;
  channel: Channel;
  images: { src: string; label: string }[];
};

export type CaseFixture = {
  id: CaseId;
  productId: ProductId;
  market: Market;
  scene: Scene;
  channel: Channel;
  title: string;
  place: string;
  skipSearch: boolean;
  polished: string;
  ownRoom?: string;
  draftFlags: string[];
  blocked?: { src: string; reason: string };
  results: ResultImage[];
  without: StereotypeImage[];
  honesty?: string;
  fidelityFailSrc?: string;
  refs: RefPhoto[];
  parse: Record<string, unknown>;
  profile: { features: string[]; avoid: string[] };
  style: Record<string, unknown>;
  searchQuery: string;
  fidelity: { threshold: number; attempts: FidelityAttempt[] };
  captions: Record<Channel, Caption>;
};

export type StepRuntime = {
  key: StepKey;
  status: "pending" | "running" | "done" | "skipped";
  phase: string;
  elapsedMs: number;
};
