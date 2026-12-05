export type Market = "us" | "jp" | "me" | "br";
export type Scene = "bedroom" | "living" | "desk" | "outdoor";
export type Channel = "tiktok" | "meta" | "pinterest";
export type ProductId = "rabbit" | "cat" | "puff";
export type CaseId = "us-bedroom" | "jp-desk" | "me-living" | "own-room" | "us-yard";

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
