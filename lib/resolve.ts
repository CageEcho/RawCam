import type { CaseId, Market, ProductId, Scene } from "./types";

export type ResolveInput = {
  productId: ProductId;
  market: Market;
  scene: Scene;
  ownPhoto: boolean;
};

export type ResolveResult = {
  caseId: CaseId | null;
  gap?: "br";
  note?: string;
};

export function resolveCase(input: ResolveInput): ResolveResult {
  if (input.market === "br") {
    return {
      caseId: null,
      gap: "br",
      note: "巴西没有场景档案。不能生成，只能去知乎提问。不会自动发帖。",
    };
  }

  if (input.ownPhoto) {
    return {
      caseId: "own-room",
      note:
        input.productId === "rabbit"
          ? "将跳过第 3、4 步。照片不会离开浏览器，成片仍是带地毯和百叶窗的预设公寓卧室。"
          : "自有场景预设是夜针兔的公寓卧室。已切换到该预设，并跳过检索。",
    };
  }

  if (input.productId === "rabbit" && input.scene === "outdoor") {
    return {
      caseId: "us-yard",
      note:
        input.market === "us"
          ? "户外成片是后院烧烤，不是阳台。知乎摘录也写后院。"
          : "后院画面来自美国预设。文化规则仍跟随你选的市场。",
    };
  }

  if (input.productId === "rabbit" && input.scene === "bedroom") {
    return {
      caseId: "us-bedroom",
      note: input.market === "us" ? undefined : "画面来自美国卧室预设。文化规则跟随当前市场。",
    };
  }

  if (input.productId === "rabbit") {
    return {
      caseId: "us-bedroom",
      note: "夜针兔备好了卧室和后院。当前场景没有单独成片，将使用美国卧室。",
    };
  }

  if (input.productId === "cat") {
    const canonical = input.scene === "desk" && input.market === "jp";
    return {
      caseId: "jp-desk",
      note: canonical
        ? undefined
        : "素猫的成片是日本空出租房。场景或市场不同时，仍用这组成片；文化规则跟随当前市场。",
    };
  }

  const canonical = input.scene === "living" && input.market === "me";
  return {
    caseId: "me-living",
    note: canonical
      ? undefined
      : "沙团的成片是中东公寓。酒精拦截只在中东市场计为命中。",
  };
}

export function mapProductUpload(files: File[]): {
  productId: ProductId;
  note: string;
} {
  const names = files.map((file) => file.name.toLowerCase()).join(" ");
  if (/沙团|圆团|(?:^|[^a-z])(?:puff|sand)(?=$|[^a-z])/.test(names)) {
    return { productId: "puff", note: "按文件名映射到预设商品「沙团」。文件没有离开浏览器。" };
  }
  if (/猫|(?:^|[^a-z])(?:cat|kit)(?=$|[^a-z])/.test(names)) {
    return { productId: "cat", note: "按文件名映射到预设商品「素猫」。文件没有离开浏览器。" };
  }
  if (/夜针|兔|哥特|(?:^|[^a-z])(?:rabbit|gothic)(?=$|[^a-z])/.test(names)) {
    return { productId: "rabbit", note: "按文件名映射到预设商品「夜针兔」。文件没有离开浏览器。" };
  }
  return {
    productId: "rabbit",
    note: "未识别的图片不会上传，也不会送给任何模型。本演示改用默认预设「夜针兔」完成走查。",
  };
}
