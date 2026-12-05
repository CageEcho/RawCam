import type { ExcerptStatus } from "./types";

export type Snippet = {
  title: string;
  url: string;
  excerpt: string;
  excerptStatus: ExcerptStatus;
};

function snippet(
  title: string,
  url: string,
  excerpt: string,
  excerptStatus: ExcerptStatus = "search_snippet",
): Snippet {
  return { title, url, excerpt, excerptStatus };
}

/** Verbatim search snippets from docs/zhihu-knowledge. Do not extend them. */
export const SNIPPETS = {
  moveIn: snippet(
    "美国留学租房攻略 | 公寓入住指南",
    "https://zhuanlan.zhihu.com/p/28740509",
    "入住的时候，公寓会给你一张表格（ Move-in Inspection ）……需要你检查包含公寓墙面、地毯和家电等等的情况。……卧室篇 1. Floor 地板/地毯：是否有破损，地毯脏不脏；……6. Shades百叶窗：百叶窗能否正常使用；7. Light灯：灯泡是否能正常工作，灯具是否完好。",
  ),
  trim: snippet(
    "在美国买房，装修和布置有什么值得注意的方面？",
    "https://www.zhihu.com/question/38387952",
    "一、室内墙角。圆角比方角要好的多。……方角容易在搬箱子搬家具等东西时被磕掉一小块,出现残缺。……二、窗套。有窗套(window trim)比较好。",
  ),
  woodHouse: snippet(
    "有没有在美国生活过的，能聊聊实际美国人民的生活吗？",
    "https://www.zhihu.com/question/10463730509",
    "房子是建于1999年的二层house，户内大概230平米，有前后草坪，草坪比房子大，伺候起来很麻烦。……现实中，70%的人住在郊区或农村，房子几乎都是独栋……房子大多是木结构，晚上走动会有咯吱声",
  ),
  dryer: snippet(
    "有哪些事情是你去到美国才知道的？",
    "https://www.zhihu.com/question/305341854",
    "如果你去过美国的郊区，那些房子每一栋都是独立的，有着宽敞的前院和后院……在这边就没有晾晒衣服的习惯，都是用烘干机……美国人烧水是挺奇葩的，他们用微波炉或者煤气灶来烧开水……很多人都没见过（电热水壶）。",
  ),
  potluck: snippet(
    "有没有生活在美国的小伙伴讲一下美国的真实生活环境是啥样的？",
    "https://www.zhihu.com/question/427396182",
    "美国地广人稀，很多城市像是被镶嵌在自然环境里……社区活动很多……我们叫Potluck，就是每个人带一份食物，一起聊天聚餐。",
  ),
  laundryTitle: snippet(
    "美国法律规定不许在自家院子里晾晒衣物是真的吗？",
    "https://www.zhihu.com/question/23742092",
    "（问题本身确认社区/法规层面是否禁止户外晾衣；相关回答链到多州晒衣绳禁令讨论。）",
    "search_snippet_title_only",
  ),
  jpReal: snippet(
    "日本租房真实分享。",
    "https://zhuanlan.zhihu.com/p/584539858",
    "租来的房子一般都是有空调，但是没有家具，连窗帘，煤气灶台都没有，家具都需要自己购买。……我刚住进去的时候没买家具，就睡在地上睡了几天，窗帘买短了，在下边糊上了白纸……这是我看房去的时候拍的照片，一下就看上了厕所的智能马桶和阳台上的大推拉窗户。",
  ),
  jpEmpty: snippet(
    "在日本租房还要自己买家具?你知道去哪买性价比好?",
    "https://zhuanlan.zhihu.com/p/118683897",
    "当你签约完走进新家时，会发现家里空荡荡，没有床、没有地铺的晚上如何过夜？小酱在广岛租房时，甚至入住时没有灯，夜晚全靠电脑度过了！",
  ),
  jpPlan: snippet(
    "日本租房时，公寓平面图该怎么看？",
    "https://zhuanlan.zhihu.com/p/403036728",
    "日本公寓（包括厨房)通常不会配备傢具……日本的大多数公寓不配备家具。除了家具之外，你可能还需购买这些东西：顶灯、窗帘、冰箱等等。……玄関……你脱鞋子的地方！",
  ),
  jpOsaka: snippet(
    "前辈分享|大阪留学生租房体验 带你看看我家的硬件设施",
    "https://zhuanlan.zhihu.com/p/40302248",
    "我的房子是2DK……房租是49000+5000管理费，三楼，无电梯。……早上起床的时候不会刺眼（暂时没按上窗帘子），只要外面刮风，我这个屋子就进风",
  ),
  jpMattress: snippet(
    "日本生活居住经验杂谈—如何置办家具家电",
    "https://zhuanlan.zhihu.com/p/38170893",
    "日本这边租房子，大多数房子里就只带有一个空调，剩下所有的家电都需要自己来想办法置办。……首先是床垫。最开始，别的家电可以没有，但是床垫是必须的",
  ),
  jpShoes: snippet(
    "为啥日本人进门脱鞋，现在还是这样？",
    "https://www.zhihu.com/question/34717001/answer/110694365",
    "在日本只要有显示地板高低的地方，就说明你需要脱下鞋子或拖鞋。日本家庭的玄关大致低6英寸（15.24cm），这里要脱鞋换上拖鞋；如果是铺榻榻米的房间，会低1~2英寸，这里连拖鞋都得脱下。",
  ),
  jpGenkan: snippet(
    "日本有哪些家居细节，很值得我们学习？",
    "https://www.zhihu.com/question/384463839",
    "再说这个和室内相差20公分的下沉式玄关，避免了室外的尘土被带入室内，同时也分隔出鞋子、雨伞以及婴儿车的区域。",
  ),
  dubaiLife: snippet(
    "在迪拜生活是什么样的？",
    "https://www.zhihu.com/question/23995465",
    "迪拜可以简单的划分为两个区域，老城和新城。……老城的建筑风格以传统阿拉伯建筑为主，楼房低矮方正……新城中有很多高端的商圈，里面包括写字楼和高层公寓……除去成型的城市地区，其余就是典型的沙漠地貌，因此迪拜沙尘比较厉害，桌子一天不擦就会落灰。……位于Dubai Marina这边的一居室的公寓月租是1万5000人民币左右……高层公寓……泳池和桑拿健身房是标配",
  ),
  dubaiNotRich: snippet(
    "在迪拜生活是什么样的？",
    "https://www.zhihu.com/question/23995465",
    "迪拜并不是遍地土豪，也有大量普通人生活在这里的……迪拜从四月到十月左右，天气极为炎热潮湿……沙尘比较厉害，桌子一天不擦就会落灰",
  ),
  dubaiStudio: snippet(
    "我是怎么消费的：年轻夫妇在迪拜月收入1万迪拉姆",
    "https://zhuanlan.zhihu.com/p/255182037",
    "夫妇住在位于Al Qusais的一个单间公寓 studio，一个房间兼做起居室和卧室，通常带厨房和卫生间……每月租金2,500迪。作为一次性消费，他们必须购买空调和必需的家具",
  ),
  smallCup: snippet(
    "沙特首次开放旅游签证，去沙特旅游有哪些禁忌和注意事项呢？",
    "https://zhuanlan.zhihu.com/p/86762955",
    "外国游客在沙特不许喝酒精饮料。……沙特人喜欢以本国特有的咖啡待客，喝的时候用小杯子……切勿携带含酒精饮品或猪肉入境",
  ),
  saTrip: snippet(
    "去沙特出差，需要注意什么？",
    "https://www.zhihu.com/question/577598912",
    "2、不要喝酒，可能带来麻烦。沙特阿拉伯禁止任何种类的酒精饮料。违反法律的人将受到数百鞭刑、驱逐出境、罚款或监禁。……3、严禁饮酒，饮酒和私自酿酒都会受到严刑制裁。",
  ),
  dubaiDrink: snippet(
    "迪拜旅游注意点和禁忌丨旅游",
    "https://zhuanlan.zhihu.com/p/56793724",
    "饮食：只有在寓所或有住房的饭店可以喝酒，其他地方不可以；非阿拉伯人要买酒必须到指定的地方拿着酒牌购买……禁食猪、马、骡、驴……",
  ),
  exportAlcohol: snippet(
    "征服中东市场！你不能不知道的风俗与禁忌",
    "https://zhuanlan.zhihu.com/p/390332304",
    "涉及酒的商品：酒（禁运品……）、酒杯、酒具、酿酒设备、酒类产品背景图片或与酒类文化有关的商品",
  ),
  amazonMe: snippet(
    "亚马逊中东站到底好不好做，并且好不好注册？",
    "https://www.zhihu.com/question/418948847",
    "禁忌五：不食猪肉不喝酒。……选品：中东国家禁忌很多，如酒和电子烟是禁止进入当地海关的；商品包装上如果有女士图案，衣服不能太暴露等。",
  ),
  dolls: snippet(
    "去沙特出差，需要注意什么？",
    "https://www.zhihu.com/question/577598912",
    "11、携带《圣经》进入该国，或携带非伊斯兰宗教物品，可能会给您带来麻烦。……严禁崇拜偶像：不允许商店出售小孩玩的洋娃娃，不得携带人物雕塑进入公共场所",
  ),
  bbq: snippet(
    "外国有哪些特色烧烤美食？",
    "https://www.zhihu.com/question/532529416/answer/2508028380",
    "去美国同事朋友家里聚会，尤其夏天，10次里9次都是后院烧烤趴。……基本上家家户户都有烧烤工具，烧烤食材也就是去一趟costco和沃尔玛的事情，独立别墅和联排别墅都有院子可以烧烤，就算住的是公寓，也会有公共的室内室外烧烤区域",
  ),
  bbqGuide: snippet(
    "超实用BBQ全攻略：如何搞一场叫人欲罢不能的美式BBQ？",
    "https://zhuanlan.zhihu.com/p/21579375",
    "BBQ才是美国夏天永恒的主题……除了自家后院、或者小区的烤架，公园里一般都有带烤架和桌椅的烧烤区域……尽量选择座椅顶上有遮棚或者附近有树荫的地方。",
  ),
  yardLife: snippet(
    "有没有在美国生活过的，能聊聊实际美国人民的生活吗？",
    "https://www.zhihu.com/question/10463730509",
    "在郊区，房子和房子之间隔得很远……孩子喜欢在院子打球……周末会去院子里烧烤、约三五朋友聚聚……有前后草坪，草坪比房子大",
  ),
  noLaundry: snippet(
    "据说在美国规定阳台不能晾衣服的，但是美国穷人买不起烘干机怎么办？",
    "https://www.zhihu.com/question/429914363/answer/1609380670",
    "不过美国确实有很多地方是不能晾衣服的。……根据《纽约时报》的调查，现在美国还有30万个社区、6000万人口被禁止户外晾晒衣服。",
  ),
  clothesline: snippet(
    "为什么美国人都使用烘衣机而不晾衣服呢？",
    "https://www.zhihu.com/question/20729178",
    "在美国的许多地方，有一种没有正式立法的禁令，叫做“晒衣绳禁令”。",
  ),
  brazil: snippet(
    "在巴西生活是怎样的体验？",
    "https://www.zhihu.com/question/27309552",
    "巴西地处热带，日照充足，气候温暖，基本上不用考虑房子的采光问题。……一到正午就把窗帘拉严实。不过，我住过四五个城市……主卧都是朝南的",
  ),
};

export const BRAZIL_ASK_URL = "https://www.zhihu.com/question/waiting";

export const BRAZIL_ASK_TITLE =
  "在巴西长期生活的朋友，能聊聊普通家庭客厅/卧室真实长什么样吗？（家具、光线、日常杂物）";

export const BRAZIL_ASK_BODY = `你好，我在整理出海商家用的「当地真实场景」参考，想尽量避免把巴西家庭拍成酒店样板间。

想请教在巴西住过的朋友（本地人/华人/留学生都欢迎）：
1）普通家庭客厅常见家具和地面是什么样？（沙发、茶几、电视柜、瓷砖/木地板/地毯？）
2）窗帘/百叶/遮光怎么用？白天室内光线观感？
3）桌上、角落常见哪些生活杂物？（充电线、遥控器、拖鞋、风扇等）
4）有没有「一看就是当地家」但广告片里很少出现的细节？
5）若方便，欢迎描述城市（如圣保罗/里约）和住房类型（公寓/独栋），文字即可，不必上图。

用途是做可追溯的场景说明，会标注来源链接；不会把回答内容冒充实拍去发广告。谢谢！`;

export const ME_COVERAGE_NOTE =
  "家具材质、地毯花纹、 majlis 坐垫布局等传统客厅细部在本轮公开摘录中不足 5 条‘硬视觉细节’；本档 5 条来源更多支撑‘公寓形态+沙尘+禁酒禁猪’。";

export const ALCOHOL_SOURCES: Snippet[] = [
  SNIPPETS.saTrip,
  SNIPPETS.smallCup,
  SNIPPETS.dubaiDrink,
  SNIPPETS.exportAlcohol,
  SNIPPETS.amazonMe,
];
