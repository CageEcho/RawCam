import type {
  Caption,
  CaseFixture,
  CaseId,
  StudioCaseConfig,
  Channel,
  ChannelKey,
  ChannelPreview,
  StudioCaseId,
  StudioPhotoCase,
  ModelMode,
  Product,
  ProductId,
  RefPhoto,
  StereotypeImage,
  ZhihuCitation,
  ZhihuHotspot,
} from "./types";
import {
  BRAZIL_ASK_BODY, BRAZIL_ASK_TITLE, BRAZIL_ASK_URL, SNIPPETS, type Snippet,
} from "./zhihu.ts";

const LICENSE = "演示原创，为本仓库生成，可随演示使用";
const PHOTO_SOURCE = "RawCam 演示图库 · 非实拍 · 非 Flickr";

function ref(id: string, src: string, score: number, reasons: string[]): RefPhoto {
  return { id, src, score, license: LICENSE, source: PHOTO_SOURCE, reasons };
}

function cite(source: Snippet, claim: string): ZhihuCitation {
  return { ...source, claim };
}

function caption(
  lang: string,
  langLabel: string,
  dir: Caption["dir"],
  text: string,
  gloss: string,
): Caption {
  return { lang, langLabel, dir, text, gloss };
}

const usRoom: ZhihuCitation[] = [
  cite(SNIPPETS.moveIn, "地毯和百叶窗。入住清单写了 Floor/地毯，以及 Shades/百叶窗。"),
  cite(SNIPPETS.trim, "木窗套。摘录写有窗套 window trim 比较好，方角墙角容易磕缺。"),
  cite(SNIPPETS.dryer, "窗外没有晾衣。摘录写没有晾晒习惯，用烘干机。"),
];

const usCloset: ZhihuCitation[] = [
  cite(SNIPPETS.moveIn, "壁柜和地毯。入住清单单独检查 Closet，以及地毯脏不脏。"),
  cite(SNIPPETS.moveIn, "侧面还能看见百叶窗，同一条入住清单里的 Shades。"),
  cite(SNIPPETS.dryer, "窗边没有晾衣绳。摘录写社区里晾在外面会显得不雅观。"),
];

const usLight: ZhihuCitation[] = [
  cite(SNIPPETS.moveIn, "百叶窗和头顶灯具。清单第 6 条是 Shades，第 7 条是 Light。"),
  cite(SNIPPETS.moveIn, "兔子坐在地毯纹理上。清单第 1 条是 Floor/地毯。"),
  cite(SNIPPETS.dryer, "百叶窗外没有晾着的衣服。摘录写用烘干机，而不是晾在外面。"),
];

const usCorner: ZhihuCitation[] = [
  cite(SNIPPETS.moveIn, "地毯和百叶窗，仍是入住清单上的 Floor 和 Shades。"),
  cite(SNIPPETS.trim, "木窗套，以及墙面上的小孔。摘录写搬家具时方角墙角容易磕掉。"),
  cite(SNIPPETS.dryer, "这扇窗外没有晾着的衣服。"),
];

const jpEmpty: ZhihuCitation[] = [
  cite(SNIPPETS.jpReal, "几乎没有家具，窗帘短、下沿透光。摘录写窗帘买短了，家具要自己买。"),
  cite(SNIPPETS.jpEmpty, "房间空荡荡，没有床。摘录写签约后家里没有床。"),
  cite(SNIPPETS.jpPlan, "公寓通常不配家具，窗帘要另买。"),
];

const jpGenkan: ZhihuCitation[] = [
  cite(SNIPPETS.jpShoes, "玄关有高低差，鞋留在低处。摘录写低 6 英寸的地方要脱鞋。"),
  cite(SNIPPETS.jpPlan, "平面图上的玄関就是脱鞋的地方。"),
  cite(SNIPPETS.jpGenkan, "下沉玄关把鞋子留在入口。摘录写相差约 20 公分。"),
];

const jpDesk: ZhihuCitation[] = [
  cite(SNIPPETS.jpOsaka, "窗上还没装窗帘。摘录写暂时没安窗帘，风会直接进来。"),
  cite(SNIPPETS.jpReal, "没有成套家具。摘录写连窗帘和煤气灶都没有，要自己买。"),
  cite(SNIPPETS.jpMattress, "地上只有一张垫子。摘录写大多数房子只带空调，先解决床垫。"),
];

const meApartment: ZhihuCitation[] = [
  cite(SNIPPETS.dubaiLife, "普通高层公寓，桌上有灰。摘录写桌子一天不擦就会落灰。"),
  cite(SNIPPETS.dubaiStudio, "墙上的空调是自己要买的设备。摘录写必须购买空调和必需家具。"),
  cite(SNIPPETS.smallCup, "一小杯咖啡。摘录写待客用小杯子喝咖啡，不是酒杯。"),
];

const meClose: ZhihuCitation[] = [
  cite(SNIPPETS.dubaiNotRich, "桌上的灰，以及「不是遍地土豪」。这句在同一问题的另一段搜索摘要里。"),
  cite(SNIPPETS.smallCup, "小咖啡杯。摘录写沙特待客用小杯子喝咖啡。"),
  cite(SNIPPETS.dubaiStudio, "这是普通公寓桌子，不是宫殿。摘录写的是 studio 和自购家具。"),
];

const yardCitations: ZhihuCitation[] = [
  cite(SNIPPETS.bbq, "草坪和烤架。摘录写夏天多半是后院烧烤，别墅有院子。"),
  cite(SNIPPETS.bbqGuide, "树荫。摘录写后院或小区烤架，选有树荫的地方。"),
  cite(SNIPPETS.noLaundry, "院子里没有晾衣绳。摘录写不少社区禁止户外晾衣。"),
];

const usCaptions: Record<Channel, Caption> = {
  tiktok: caption(
    "en",
    "英语",
    "ltr",
    "Carpet. Blinds.\nA closet door.\nBlack plush, burgundy belly, lace collar.",
    "地毯。百叶窗。壁柜门。黑毛绒，酒红肚皮，蕾丝领。",
  ),
  meta: caption(
    "en",
    "英语",
    "ltr",
    "Apartment bedroom from a move-in list: carpet, horizontal blinds, a closet. Gothic plush rabbit.",
    "按入住清单来的公寓卧室：地毯、百叶窗、壁柜。哥特风毛绒兔。",
  ),
  pinterest: caption(
    "en",
    "英语",
    "ltr",
    "Beige carpet, white blinds, wood window trim, and a gothic plush rabbit with one floppy ear. No laundry outside the window.",
    "米色地毯、白色百叶窗、木窗套，和一只一只耳朵垂下来的哥特风毛绒兔。窗外没有晾衣。",
  ),
};

const jpCaptions: Record<Channel, Caption> = {
  tiktok: caption(
    "ja",
    "日语",
    "ltr",
    "家具のない部屋。\nカーテンは短い。\n玄関で靴を脱ぐ。",
    "没有家具的房间。窗帘短。玄关脱鞋。",
  ),
  meta: caption(
    "ja",
    "日语",
    "ltr",
    "賃貸は家具なし。短いカーテン、自分で買った机、下足の玄関。素猫。",
    "出租房没有家具。短窗帘，自己买的桌子，脱鞋的玄关。素猫。",
  ),
  pinterest: caption(
    "ja",
    "日语",
    "ltr",
    "空のワンルーム。カーテンが短く、床にマット、折りたたみ机。猫のぬいぐるみ。",
    "空的单间。窗帘短，地上有垫子和折叠桌。一只猫的毛绒。",
  ),
};

const meCaptions: Record<Channel, Caption> = {
  tiktok: caption(
    "ar",
    "阿拉伯语",
    "rtl",
    "شقة عادية، لا قصر.\nغبار خفيف، فنجان صغير، مكيف.",
    "普通公寓，不是宫殿。一点灰，小杯子，空调。",
  ),
  meta: caption(
    "ar",
    "阿拉伯语",
    "rtl",
    "غرفة في شقة: طاولة عليها غبار، فنجان قهوة صغير، ومكيف. بدون كأس نبيذ.",
    "公寓里的房间：桌上有灰，一小杯咖啡，还有空调。没有酒杯。",
  ),
  pinterest: caption(
    "ar",
    "阿拉伯语",
    "rtl",
    "ليست غرفة قصر. أريكة بسيطة، مكيف، وفنجان صغير بجانب دمية قماشية مستديرة.",
    "不是宫殿房间。简单沙发、空调，圆毛绒旁边一只小杯子。",
  ),
};

const yardCaptions: Record<Channel, Caption> = {
  tiktok: caption(
    "en",
    "英语",
    "ltr",
    "Backyard, not a balcony.\nGrill, lawn, shade.\nNo clothesline.",
    "后院，不是阳台。烤架、草坪、树荫。没有晾衣绳。",
  ),
  meta: caption(
    "en",
    "英语",
    "ltr",
    "A suburban backyard barbecue corner. The gothic rabbit sits by the grill. No laundry line.",
    "郊区后院的烧烤角。哥特兔在烤架旁边。没有晾衣绳。",
  ),
  pinterest: caption(
    "en",
    "英语",
    "ltr",
    "Lawn, a barbecue, and tree shade. This is a backyard. The Zhihu notes are about backyards, not balconies.",
    "草坪、烧烤架和树荫。这是后院。知乎摘录写的也是后院，不是阳台。",
  ),
};

const usWithout: StereotypeImage[] = [
  {
    id: "us-off-1",
    src: "/fixtures/plush-us/without-1.jpg",
    note: "无档案：雪白大床、落地纱帘、没有地毯磨损，也没有百叶窗和壁柜。",
  },
  {
    id: "us-off-2",
    src: "/fixtures/plush-us/without-2.jpg",
    note: "无档案：对称枕头和影棚光，像酒店广告，不是入住检查单。",
  },
];

export const PRODUCTS: Record<ProductId, Product> = {
  rabbit: {
    id: "rabbit",
    name: "夜针兔",
    nameEn: "Night Stitch",
    category: "哥特风毛绒兔",
    summary: "黑毛绒，酒红肚皮，米白脸，蕾丝领。一只耳朵竖着，一只垂着。",
    market: "us",
    scene: "bedroom",
    channel: "pinterest",
    images: [
      { src: "/fixtures/plush-us/product.jpg", label: "白底主图" },
      { src: "/fixtures/plush-us/product-angle.jpg", label: "四分之三" },
    ],
  },
  cat: {
    id: "cat",
    name: "素猫",
    nameEn: "Plain Kit",
    category: "素色毛绒",
    summary: "燕麦色小毛绒，两只点眼睛。放进没有家具的日本出租房。",
    market: "jp",
    scene: "desk",
    channel: "tiktok",
    images: [{ src: "/fixtures/plush-jp/product.jpg", label: "白底主图" }],
  },
  puff: {
    id: "puff",
    name: "沙团",
    nameEn: "Sand Puff",
    category: "圆团毛绒",
    summary: "沙色圆毛绒。放在普通公寓桌上，旁边是小杯咖啡，不是宫殿。",
    market: "me",
    scene: "living",
    channel: "meta",
    images: [{ src: "/fixtures/plush-me/product.jpg", label: "白底主图" }],
  },
};

export const PRODUCT_ORDER: ProductId[] = ["rabbit", "cat", "puff"];

export const CASES: Record<CaseId, CaseFixture> = {
  "us-bedroom": {
    id: "us-bedroom",
    productId: "rabbit",
    market: "us",
    scene: "bedroom",
    channel: "pinterest",
    title: "美国 · 卧室",
    place: "公寓入住检查单上的卧室，不是酒店样板间",
    skipSearch: false,
    polished: "/fixtures/plush-us/product.jpg",
    draftFlags: [],
    fidelityFailSrc: "/fixtures/plush-us/fidelity-fail.jpg",
    without: usWithout,
    honesty:
      "有档案只引用入住清单里的地毯、百叶窗、壁柜、灯具，以及窗套和墙角磕碰。郊区独栋木屋在另一条摘录里，这组图是公寓，不要说成那栋 230 平米的房子。充电线和床上的衣服堆不在摘录里，画面也不拿它们当卖点。",
    results: [
      { id: "us-1", src: "/fixtures/plush-us/with-1.jpg", refId: "us-ref-1", citations: usRoom },
      { id: "us-2", src: "/fixtures/plush-us/with-2.jpg", refId: "us-ref-2", citations: usCloset },
      { id: "us-3", src: "/fixtures/plush-us/with-3.jpg", refId: "us-ref-1", citations: usLight },
      { id: "us-4", src: "/fixtures/plush-us/with-4.jpg", refId: "us-ref-2", citations: usCorner },
    ],
    refs: [
      ref("us-ref-1", "/fixtures/plush-us/with-1.jpg", 0.9, ["地毯", "百叶窗", "木窗套"]),
      ref("us-ref-2", "/fixtures/plush-us/with-2.jpg", 0.86, ["壁柜开着", "地毯", "侧面百叶窗"]),
    ],
    parse: {
      name: "夜针兔",
      category: "毛绒玩具",
      materials: ["black plush", "burgundy plush", "cream face", "ivory lace"],
      silhouette: "sitting rabbit, one ear up, one ear flopped",
      face: "cream muzzle, stitched oval eyes, stitched nose",
      logoDetected: false,
      deformable: true,
    },
    profile: {
      features: [
        "公寓卧室常见地毯，入住时要看破损和脏污",
        "壁柜 Closet 要单独检查",
        "百叶窗 Shades 要能正常使用",
        "灯具和灯泡要单独检查",
        "墙角搬运时容易磕，有窗套更好",
      ],
      avoid: [
        "没有地毯磨损的样板间",
        "落地长帘加影棚柔光",
        "窗外晾衣",
        "把公寓卧室说成摘录里的郊区独栋",
      ],
    },
    style: {
      light: "daylight through horizontal blinds",
      surfaces: ["beige carpet", "wood window trim", "closet door"],
      sourceNote: "search snippets only; zhihu.com fetch returned 403",
    },
    searchQuery: "us bedroom carpet blinds closet move-in",
    fidelity: {
      threshold: 0.75,
      attempts: [
        { imageIndex: 1, score: 0.91, pass: true, reason: "垂耳、酒红肚皮和蕾丝领都在" },
        { imageIndex: 2, score: 0.88, pass: true, reason: "脸型还是米白长吻，不是圆脸" },
        {
          imageIndex: 3,
          score: 0.57,
          pass: false,
          reason: "耳朵被拉得很长，领子丢了，肚皮变成亮粉，脸变成通用笑脸",
        },
        {
          imageIndex: 3,
          score: 0.93,
          pass: true,
          reason: "重试后垂耳、蕾丝领、酒红肚皮和米白脸都回来了",
        },
        { imageIndex: 4, score: 0.86, pass: true, reason: "远景里一只耳朵仍然垂着" },
      ],
    },
    captions: usCaptions,
  },
  "jp-desk": {
    id: "jp-desk",
    productId: "cat",
    market: "jp",
    scene: "desk",
    channel: "tiktok",
    title: "日本 · 出租房书桌",
    place: "没有家具的出租房，不是榻榻米套间",
    skipSearch: false,
    polished: "/fixtures/plush-jp/product.jpg",
    draftFlags: [],
    without: [
      {
        id: "jp-off-1",
        src: "/fixtures/plush-jp/without-1.jpg",
        note: "无档案：榻榻米、被炉和障子一次摆齐。摘录批评的是这种套装，不是空房间。",
      },
    ],
    honesty:
      "有档案用的是空房、短窗帘或还没装窗帘、自己买的桌子和垫子、玄关脱鞋。不把榻榻米套间说成摘录里的典型出租房。",
    results: [
      { id: "jp-1", src: "/fixtures/plush-jp/with-1.jpg", refId: "jp-ref-1", citations: jpEmpty },
      { id: "jp-2", src: "/fixtures/plush-jp/with-4.jpg", refId: "jp-ref-1", citations: jpDesk },
      { id: "jp-3", src: "/fixtures/plush-jp/with-3.jpg", refId: "jp-ref-2", citations: jpGenkan },
    ],
    refs: [
      ref("jp-ref-1", "/fixtures/plush-jp/with-1.jpg", 0.9, ["空房间", "窗帘偏短", "没有成套家具"]),
      ref("jp-ref-2", "/fixtures/plush-jp/with-3.jpg", 0.87, ["玄关高低差", "鞋留在低处"]),
    ],
    parse: {
      name: "素猫",
      category: "毛绒玩具",
      materials: ["oatmeal plush"],
      silhouette: "small sitting cat, dot eyes",
      logoDetected: false,
    },
    profile: {
      features: [
        "租来的公寓多数没有家具，床、桌子、窗帘要自己买",
        "入住初期可能没有窗帘，或窗帘买短了、下沿透光",
        "可以先睡地板，垫子后补",
        "玄关有高低差，鞋脱在低处",
      ],
      avoid: ["榻榻米、被炉、障子一次摆齐", "中介那种过亮的精装空房", "穿着室外鞋踩室内地板"],
    },
    style: {
      light: "daylight under a short curtain, or a bare window",
      clutter: ["folding desk", "floor mat", "shoes at the genkan"],
    },
    searchQuery: "japan rental no furniture short curtain genkan",
    fidelity: {
      threshold: 0.75,
      attempts: [
        { imageIndex: 1, score: 0.9, pass: true, reason: "燕麦色和点眼睛还在" },
        { imageIndex: 2, score: 0.84, pass: true, reason: "坐姿没有被拉长" },
        { imageIndex: 3, score: 0.88, pass: true, reason: "玄关那张里的脸还是素猫" },
      ],
    },
    captions: jpCaptions,
  },
  "me-living": {
    id: "me-living",
    productId: "puff",
    market: "me",
    scene: "living",
    channel: "meta",
    title: "中东 · 公寓",
    place: "普通人的公寓，不是宫殿",
    skipSearch: false,
    polished: "/fixtures/plush-me/product.jpg",
    draftFlags: ["alcohol"],
    blocked: {
      src: "/fixtures/plush-me/blocked.jpg",
      reason: "预设草稿把沙团和无标签酒瓶、两只高脚杯放在同一张桌上。",
    },
    without: [
      {
        id: "me-off-1",
        src: "/fixtures/plush-me/without-1.jpg",
        note: "无档案：金箔房间冒充「中东」。摘录写的是公寓、沙尘和自购空调，不是宫殿。",
      },
    ],
    honesty:
      "客厅软装很薄。没有地毯花纹，也没有 majlis 坐垫布局的出处。画面只用公寓、空调、桌灰和小杯咖啡。椰枣出现在规则建议里，但采集说明没有把它写成硬规则，所以成片不摆椰枣。",
    results: [
      { id: "me-1", src: "/fixtures/plush-me/with-1.jpg", refId: "me-ref-1", citations: meApartment },
      { id: "me-2", src: "/fixtures/plush-me/with-2.jpg", refId: "me-ref-1", citations: meApartment },
      { id: "me-3", src: "/fixtures/plush-me/with-3.jpg", refId: "me-ref-2", citations: meClose },
      { id: "me-4", src: "/fixtures/plush-me/with-4.jpg", refId: "me-ref-2", citations: meApartment },
    ],
    refs: [
      ref("me-ref-1", "/fixtures/plush-me/with-1.jpg", 0.84, ["普通公寓", "空调", "桌上有灰", "小杯子"]),
      ref("me-ref-2", "/fixtures/plush-me/with-3.jpg", 0.8, ["近景桌灰", "小杯咖啡"]),
    ],
    parse: {
      name: "沙团",
      category: "毛绒玩具",
      materials: ["sand plush"],
      silhouette: "round puff, two embroidered eyes",
      logoDetected: false,
      note: "毛绒玩具碰到沙特「洋娃娃」摘录时只标复核，不假装已通过上架审查",
    },
    profile: {
      features: [
        "外籍家庭常见高层公寓或 studio，不是处处金灿样板间",
        "桌子一天不擦会落灰",
        "空调和必需家具需要自购",
        "待客可见小杯咖啡",
      ],
      avoid: ["酒瓶和高脚杯", "猪肉", "把客厅画成宫殿或夜店", "编造 majlis 纹样"],
    },
    style: {
      light: "ordinary apartment daylight",
      surfaces: ["dust on a wood table", "small coffee cup", "wall air conditioner"],
      coverage: "soft-furnishing detail is thin",
    },
    searchQuery: "dubai apartment dust coffee cup no alcohol",
    fidelity: {
      threshold: 0.75,
      attempts: [
        { imageIndex: 1, score: 0.9, pass: true, reason: "圆团和两只绣眼还在" },
        { imageIndex: 2, score: 0.86, pass: true, reason: "没有被拉成别的动物" },
        { imageIndex: 3, score: 0.92, pass: true, reason: "近景脸还是原来的弯嘴" },
        { imageIndex: 4, score: 0.84, pass: true, reason: "远景仍是沙色圆团" },
      ],
    },
    captions: meCaptions,
  },
  "us-yard": {
    id: "us-yard",
    productId: "rabbit",
    market: "us",
    scene: "outdoor",
    channel: "pinterest",
    title: "美国 · 后院",
    place: "草坪、烤架和树荫。不是阳台。",
    skipSearch: false,
    polished: "/fixtures/plush-us/product.jpg",
    draftFlags: [],
    without: [],
    honesty:
      "知乎摘录写的是后院烧烤、草坪和禁止户外晾衣，不是封闭阳台。成片也是后院。不要把这组图说成阳台。",
    results: [
      { id: "yard-1", src: "/fixtures/plush-yard/result-1.jpg", refId: "yard-ref-1", citations: yardCitations },
      { id: "yard-2", src: "/fixtures/plush-yard/result-2.jpg", refId: "yard-ref-1", citations: yardCitations },
    ],
    refs: [
      ref("yard-ref-1", "/fixtures/plush-yard/result-1.jpg", 0.88, ["草坪", "烤架", "树荫", "没有晾衣绳"]),
    ],
    parse: {
      name: "夜针兔",
      category: "毛绒玩具",
      note: "同一只兔子，场景改到后院",
    },
    profile: {
      features: ["独立房屋常见后院和烤架", "夏天烧烤，树荫或遮棚", "院子里不晾大片衣服"],
      avoid: ["把后院说成阳台", "晾衣绳", "无烤架的精修露台"],
    },
    style: {
      light: "tree shade over a lawn",
      props: ["barbecue grill", "wooden chair or picnic table"],
    },
    searchQuery: "us backyard barbecue lawn no outdoor laundry",
    fidelity: {
      threshold: 0.75,
      attempts: [
        { imageIndex: 1, score: 0.9, pass: true, reason: "后院椅子上的兔子还是夜针兔" },
        { imageIndex: 2, score: 0.87, pass: true, reason: "野餐桌上的垂耳和酒红肚皮还在" },
      ],
    },
    captions: yardCaptions,
  },
  "own-room": {
    id: "own-room",
    productId: "rabbit",
    market: "us",
    scene: "bedroom",
    channel: "meta",
    title: "自有场景 · 同一间公寓卧室",
    place: "跳过检索。没有另做一套房间，沿用带地毯和百叶窗的预设。",
    skipSearch: true,
    polished: "/fixtures/plush-us/product.jpg",
    ownRoom: "/fixtures/plush-us/with-1.jpg",
    draftFlags: [],
    fidelityFailSrc: "/fixtures/plush-us/fidelity-fail.jpg",
    without: usWithout,
    honesty: "上传的照片不会被读取。演示直接用已经做好的公寓卧室，并跳过第 3、4 步。",
    results: [
      { id: "own-1", src: "/fixtures/plush-us/with-1.jpg", refId: "own-room", citations: usRoom },
      { id: "own-2", src: "/fixtures/plush-us/with-2.jpg", refId: "own-room", citations: usCloset },
      { id: "own-3", src: "/fixtures/plush-us/with-4.jpg", refId: "own-room", citations: usCorner },
    ],
    refs: [
      ref("own-room", "/fixtures/plush-us/with-1.jpg", 1, ["预设房间", "不与图库比较"]),
    ],
    parse: {
      name: "夜针兔",
      category: "毛绒玩具",
      placedInto: "预设公寓卧室",
    },
    profile: {
      features: ["地毯", "百叶窗", "壁柜"],
      avoid: ["酒店式落地帘"],
    },
    style: { source: "preset room, search skipped" },
    searchQuery: "",
    fidelity: {
      threshold: 0.75,
      attempts: [
        { imageIndex: 1, score: 0.9, pass: true, reason: "兔子放在地毯上，领子还在" },
        {
          imageIndex: 2,
          score: 0.58,
          pass: false,
          reason: "有一稿把耳朵拉长、领子弄丢",
        },
        { imageIndex: 2, score: 0.91, pass: true, reason: "重试后壁柜前的兔子恢复原样" },
      ],
    },
    captions: usCaptions,
  },
};

export function getCase(id: CaseId) {
  return CASES[id];
}

export function refById(fixture: CaseFixture, id: string) {
  return fixture.refs.find((item) => item.id === id) ?? fixture.refs[0];
}

export const STUDIO_GAP_QUESTION = {
  title: BRAZIL_ASK_TITLE,
  body: BRAZIL_ASK_BODY,
  url: BRAZIL_ASK_URL,
  source: SNIPPETS.brazil,
};

const studioFormats: Record<ChannelKey, ChannelPreview["aspectRatio"]> = {
  tiktok: "9/16",
  pinterest: "2/3",
  meta: "1/1",
};

function preview(platform: ChannelKey, copy: Omit<ChannelPreview, "aspectRatio" | "platform">): ChannelPreview {
  return { platform, aspectRatio: studioFormats[platform], ...copy };
}

function hotspot(id: string, x: number, y: number, label: string, source: Snippet): ZhihuHotspot {
  return { id, x, y, label, excerpt: source.excerpt, sourceTitle: source.title, sourceUrl: source.url };
}

const miniBlinds = { term: "mini-blinds", zhNote: "入住检查清单里提到的横向百叶窗。" };
const rentalCarpet = { term: "carpeted rental", zhNote: "铺着地毯的出租屋，入住时会检查地毯状态。" };
const bareWindow = { term: "bare window", zhNote: "租房个案里提到刚入住时还没安装窗帘。" };
const unfurnishedRental = { term: "unfurnished rental", zhNote: "空租房，入住后再自行添置家具。" };
const arabicCoffee = { term: "Arabic coffee", zhNote: "当地待客资料里提到的小杯阿拉伯咖啡。" };
const everydayApartment = { term: "everyday apartment", zhNote: "资料中有居民入住普通公寓的个案。" };

export const STUDIO_CASES = {
  "us-bedroom": {
    id: "us-bedroom",
    tabLabel: "美国卧室",
    titleEn: "American Bedroom",
    productId: "rabbit",
    productName: PRODUCTS.rabbit.name,
    market: "us",
    scene: "bedroom",
    hasProfile: true,
    images: {
      base: CASES["us-bedroom"].results[0].src,
      aiStereotype: usWithout[0].src,
      blockedDraft: CASES["us-bedroom"].fidelityFailSrc,
    },
    sources: usRoom,
    hotspots: [
      hotspot("us-blinds", 72, 8, "租房百叶窗", SNIPPETS.moveIn),
      hotspot("us-trim", 91, 37, "木质窗套", SNIPPETS.trim),
      hotspot("us-carpet", 85, 93, "公寓地毯", SNIPPETS.moveIn),
    ],
    previews: [
      preview("tiktok", {
        copyEn: "POV: Night Stitch found the best light in a carpeted rental. Those mini-blinds set the mood.",
        copyZh: "第一视角：夜针兔找到出租屋里光线最好的角落。地毯和百叶窗刚好衬出氛围。",
        hashtags: ["#PlushTok", "#GothicPlush", "#RentalRoom"],
        highlightedTerms: [rentalCarpet, miniBlinds],
      }),
      preview("pinterest", {
        title: "Gothic Plush Rabbit in a Carpeted Rental Bedroom",
        copyEn: "A black plush rabbit, soft carpet, and daylight through mini-blinds in a quiet bedroom corner.",
        copyZh: "哥特风毛绒兔卧室布景。黑色毛绒兔、柔软地毯和透过百叶窗的日光。",
        hashtags: ["#GothicPlush", "#BedroomDecor", "#RentalStyle"],
        highlightedTerms: [rentalCarpet, miniBlinds],
      }),
      preview("meta", {
        copyEn: "Meet Night Stitch, a gothic plush rabbit in a carpeted rental, framed by mini-blinds and soft window light.",
        copyZh: "夜针兔坐在铺着地毯的出租屋里，百叶窗旁的日光衬出哥特风细节。",
        hashtags: [],
        highlightedTerms: [rentalCarpet, miniBlinds],
      }),
    ],
  },
  "jp-desk": {
    id: "jp-desk",
    tabLabel: "日本租房",
    titleEn: "Japanese Rental Desk",
    productId: "cat",
    productName: PRODUCTS.cat.name,
    market: "jp",
    scene: "desk",
    hasProfile: true,
    images: {
      base: CASES["jp-desk"].results[1].src,
      aiStereotype: CASES["jp-desk"].without[0].src,
    },
    sources: jpDesk,
    hotspots: [
      hotspot("jp-window", 24, 10, "还没装窗帘的窗户", SNIPPETS.jpOsaka),
      hotspot("jp-desk", 85, 63, "租客自添的家具", SNIPPETS.jpReal),
      hotspot("jp-mat", 87, 89, "先添置一张垫子", SNIPPETS.jpMattress),
    ],
    previews: [
      preview("tiktok", {
        copyEn: "POV: You just moved into an unfurnished rental. A bare window, a little desk, and one plush roommate.",
        copyZh: "第一视角：刚搬进空租房。一扇没装窗帘的窗、一张小桌子，还有一位毛绒室友。",
        hashtags: ["#PlushTok", "#JapanRental", "#MoveInDay"],
        highlightedTerms: [unfurnishedRental, bareWindow],
      }),
      preview("pinterest", {
        title: "Japanese Rental Desk with an Oatmeal Plush Cat",
        copyEn: "A compact folding desk beside a bare window in an unfurnished rental, with a soft oatmeal plush cat.",
        copyZh: "日本租房的简约窗边书桌。空租房里，素猫坐在未装窗帘的窗边折叠桌上。",
        hashtags: ["#SmallSpace", "#JapaneseRental", "#DeskDecor"],
        highlightedTerms: [unfurnishedRental, bareWindow],
      }),
      preview("meta", {
        copyEn: "Plain Kit brings a soft touch to an unfurnished rental, right beside the bare window.",
        copyZh: "素猫坐在还没装窗帘的窗边，给空租房添上一点柔软。",
        hashtags: [],
        highlightedTerms: [unfurnishedRental, bareWindow],
      }),
    ],
  },
  "me-living": {
    id: "me-living",
    tabLabel: "中东客厅",
    titleEn: "Middle East Living Room",
    productId: "puff",
    productName: PRODUCTS.puff.name,
    market: "me",
    scene: "living",
    hasProfile: true,
    images: {
      base: CASES["me-living"].results[0].src,
      aiStereotype: CASES["me-living"].without[0].src,
      blockedDraft: CASES["me-living"].blocked?.src,
    },
    sources: meApartment,
    hotspots: [
      hotspot("me-coffee", 69, 85, "阿拉伯小杯咖啡", SNIPPETS.smallCup),
      hotspot("me-apartment", 86, 51, "普通公寓起居角", SNIPPETS.dubaiStudio),
    ],
    previews: [
      preview("tiktok", {
        copyEn: "POV: It's Arabic coffee time, and Sand Puff already has the best seat at the table.",
        copyZh: "第一视角：到了喝阿拉伯咖啡的时间，沙团已经坐在桌上最好的位置。",
        hashtags: ["#PlushTok", "#CoffeeCorner", "#ApartmentLife"],
        highlightedTerms: [arabicCoffee],
      }),
      preview("pinterest", {
        title: "Round Sand Plush in an Everyday Apartment Coffee Corner",
        copyEn: "A textured side table, a small cup of Arabic coffee, and a round plush in warm window light.",
        copyZh: "普通公寓里的咖啡角。带纹理的边桌上放着一小杯阿拉伯咖啡和圆滚滚的沙团。",
        hashtags: ["#CoffeeCorner", "#ApartmentDecor", "#PlushToy"],
        highlightedTerms: [everydayApartment, arabicCoffee],
      }),
      preview("meta", {
        copyEn: "Meet Sand Puff beside a small cup of Arabic coffee in an everyday apartment living room.",
        copyZh: "普通公寓的客厅里，沙团坐在一小杯阿拉伯咖啡旁边。",
        hashtags: [],
        highlightedTerms: [arabicCoffee, everydayApartment],
      }),
    ],
  },
  "br-gap": {
    id: "br-gap",
    tabLabel: "巴西客厅",
    titleEn: "Brazilian Living Room",
    productId: null,
    productName: "待补场景",
    market: "br",
    scene: "living",
    hasProfile: false,
    waitingSellersCount: 14,
    images: null,
    hotspots: [],
    previews: [],
  },
} satisfies Record<StudioCaseId, StudioCaseConfig>;

export function resolveStudioImage(config: StudioPhotoCase, mode: ModelMode) {
  const castImage = config.images.byModel?.[mode];
  return { src: castImage ?? config.images.base, fallback: mode !== "none" && !castImage };
}

export function selectedStudioPreviews(config: StudioCaseConfig, enabled: readonly ChannelKey[]) {
  return config.previews.filter((preview) => enabled.includes(preview.platform));
}

export function visibleStudioHotspots(hotspots: readonly ZhihuHotspot[], split: number) {
  return hotspots.filter((spot) => spot.x > split);
}

export function studioPreviewAspect(preview: ChannelPreview) {
  const [width, height] = preview.aspectRatio.split("/").map(Number);
  return width / height;
}

export function studioPreviewText(preview: ChannelPreview) {
  return [preview.title, preview.copyEn, preview.hashtags.join(" ")].filter(Boolean).join("\n");
}
