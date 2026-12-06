import type { StepKey } from "./types";

export const STEP_ORDER: {
  key: StepKey;
  n: number;
  title: string;
  copy: string;
  skipCopy: string;
  ms: number;
}[] = [
  {
    key: "parse",
    n: 1,
    title: "商品解析",
    copy: "正在载入预设商品轮廓、材质与主色…",
    skipCopy: "",
    ms: 610,
  },
  {
    key: "profile",
    n: 2,
    title: "场景档案",
    copy: "正在匹配当地生活场景档案…",
    skipCopy: "",
    ms: 620,
  },
  {
    key: "search",
    n: 3,
    title: "检索实拍",
    copy: "正在读取本地参考图库…",
    skipCopy: "已跳过 · 使用上传的场景照片",
    ms: 700,
  },
  {
    key: "rank",
    n: 4,
    title: "参考打分",
    copy: "正在为参考图打分并筛选…",
    skipCopy: "已跳过 · 不再检索参考图",
    ms: 570,
  },
  {
    key: "style",
    n: 5,
    title: "风格抽取",
    copy: "正在从参考图抽取光线与杂物风格…",
    skipCopy: "正在从你的房间照片抽取风格…",
    ms: 600,
  },
  {
    key: "culture",
    n: 6,
    title: "文化风险检查",
    copy: "正在检查文化风险…",
    skipCopy: "",
    ms: 1600,
  },
  {
    key: "generate",
    n: 7,
    title: "场景生成",
    copy: "正在载入实景成片…",
    skipCopy: "",
    ms: 830,
  },
  {
    key: "fidelity",
    n: 8,
    title: "商品保真校验",
    copy: "正在核对商品是否变形…",
    skipCopy: "",
    ms: 1600,
  },
  {
    key: "roughen",
    n: 9,
    title: "粗糙化",
    copy: "正在按粗糙度处理画面…",
    skipCopy: "",
    ms: 650,
  },
  {
    key: "caption",
    n: 10,
    title: "文案导出",
    copy: "正在整理渠道文案与导出规格…",
    skipCopy: "",
    ms: 630,
  },
];

export function initialSteps() {
  return STEP_ORDER.map((step) => ({
    key: step.key,
    status: "pending" as const,
    phase: "",
    elapsedMs: 0,
  }));
}
