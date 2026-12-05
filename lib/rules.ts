import type { Market } from "./types";
import { ALCOHOL_SOURCES, ME_COVERAGE_NOTE, SNIPPETS } from "./zhihu.ts";

export type RiskLevel = "low" | "medium" | "high";

export type CultureRule = {
  id: string;
  markets: Market[] | "all";
  level: RiskLevel;
  title: string;
  test: string;
  action: string;
  suggest: string[];
};

export const CULTURE_RULES: CultureRule[] = [
  {
    id: "ME-ALCOHOL",
    markets: ["me"],
    level: "high",
    title: "酒精器具",
    test: "酒瓶、高脚杯、酒吧车、香槟或明确的酒类",
    action: "拦截该草稿。摘录里写明的待客是小杯咖啡；规则建议还提到茶具。椰枣写在建议里，但采集说明没有把它当成硬规则。",
    suggest: ["小杯咖啡", "茶具"],
  },
  {
    id: "ME-MODESTY",
    markets: ["me"],
    level: "high",
    title: "着装暴露",
    test: "有人出镜且着装暴露",
    action: "拦截。本演示不生成有人场景",
    suggest: ["无人出镜"],
  },
  {
    id: "ME-PORK",
    markets: ["me"],
    level: "high",
    title: "猪肉食品",
    test: "猪肉或可辨认的猪肉食品",
    action: "拦截并换成水果或干果",
    suggest: ["椰枣", "水果"],
  },
  {
    id: "ME-SOLE",
    markets: ["me"],
    level: "medium",
    title: "鞋底朝向镜头",
    test: "脚底或鞋底正对镜头",
    action: "改构图",
    suggest: ["不出现脚部"],
  },
  {
    id: "JP-TRASH",
    markets: ["jp"],
    level: "medium",
    title: "脏乱而不是生活感",
    test: "垃圾袋、食物残渣、明显污渍",
    action: "保留文具和杯具，去掉垃圾",
    suggest: ["笔记本", "茶杯", "纸张"],
  },
  {
    id: "JP-SHOES",
    markets: ["jp"],
    level: "low",
    title: "鞋上桌或上床",
    test: "鞋子出现在书桌或床铺上",
    action: "移除",
    suggest: ["鞋子留在玄关"],
  },
  {
    id: "US-CLAIM",
    markets: ["us"],
    level: "medium",
    title: "功效或收入承诺",
    test: "文案承诺医疗功效、收入或「真实测评」",
    action: "改写成场景描述",
    suggest: ["只写材质、光线和房间"],
  },
  {
    id: "ALL-LOGO",
    markets: "all",
    level: "medium",
    title: "他人商标与肖像",
    test: "可识别的第三方商标、名人或真人脸",
    action: "移除",
    suggest: ["无标识器物"],
  },
  {
    id: "ALL-REVIEW",
    markets: "all",
    level: "medium",
    title: "不做买家秀",
    test: "开箱、买家秀、使用一周之类的评价口吻",
    action: "本产品不提供这类场景，也不写这类文案",
    suggest: ["生活场景描述"],
  },
];

export type CheckedRule = {
  id: string;
  title: string;
  level: RiskLevel;
  status: "pass" | "resolved" | "review";
  detail: string;
};

export type CultureSource = {
  title: string;
  url: string;
  excerpt: string;
};

export type CultureReport = {
  market: Market;
  finalLevel: RiskLevel;
  summary: string;
  checked: CheckedRule[];
  suggestions: string[];
  alcoholIntercepted: boolean;
  sources: CultureSource[];
  thinNote?: string;
};

const MARKET_NAME: Record<Market, string> = {
  us: "美国",
  jp: "日本",
  me: "中东",
  br: "巴西",
};

export function rulesFor(market: Market) {
  return CULTURE_RULES.filter(
    (rule) => rule.markets === "all" || rule.markets.includes(market),
  );
}

export function evaluateCulture(market: Market, draftFlags: string[]): CultureReport {
  const alcohol = draftFlags.includes("alcohol") && market === "me";
  const checked: CheckedRule[] = rulesFor(market).map((rule) => {
    if (rule.id === "ME-ALCOHOL" && alcohol) {
      return {
        id: rule.id,
        title: rule.title,
        level: rule.level,
        status: "resolved",
        detail:
          "预设草稿把沙团、无标签酒瓶和两只高脚杯放在一起。按知乎摘录，酒、酒杯、酒具和酒类画面要拦下。处置后的成片只有小杯咖啡。",
      };
    }
    return {
      id: rule.id,
      title: rule.title,
      level: rule.level,
      status: "pass",
      detail: "未命中。",
    };
  });

  if (market === "me") {
    checked.push({
      id: "ME-DOLL",
      title: "毛绒与洋娃娃摘录",
      level: "high",
      status: "review",
      detail: `沙特出差回答写到：${SNIPPETS.dolls.excerpt} 沙团是演示毛绒，这里只标成需人工复核，不作为上架结论。`,
    });
  }

  if (alcohol) {
    return {
      market,
      finalLevel: "low",
      summary:
        "中东市场：草稿命中酒精器具，风险高。已拦截。摘录里写明的待客是小杯咖啡。处置后风险：低。",
      checked,
      suggestions: ["小杯咖啡", "茶具"],
      alcoholIntercepted: true,
      sources: ALCOHOL_SOURCES.map((item) => ({
        title: item.title,
        url: item.url,
        excerpt: item.excerpt,
      })),
      thinNote: ME_COVERAGE_NOTE,
    };
  }

  return {
    market,
    finalLevel: "low",
    summary:
      market === "br"
        ? "巴西没有场景档案，不能审查出成片。"
        : `${MARKET_NAME[market]}市场规则已检查。处置后风险：低。`,
    checked,
    suggestions: [],
    alcoholIntercepted: false,
    sources: [],
    thinNote: market === "me" ? ME_COVERAGE_NOTE : undefined,
  };
}
