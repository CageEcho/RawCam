# 粗糙相机 RawCam

**商品是真的，场景也该是真的。**

粗糙相机 RawCam，是一套基于知乎海外经验的跨文化真实场景工具。它的第一个应用，是帮出海商家把干净的商品图放进当地生活场景里：保留随手拍的构图、光线和生活细节，同时在成片里写上 AI 生成标识。当前这条演示以毛绒玩具店 PlushThis 为主线，走通「选市场、对照当地场景、导出带标识的成片」。

这是一份可以在仓库里走查的演示，不是已经接上在线模型和账户体系的产品。GitHub 仓库本身不是演示站，这里也不提供公网地址。

| 商品 | 英文名 | 这份演示里能看完的对照 |
| --- | --- | --- |
| 黑红哥特兔 | Black & Red Goth Bunny | 美国卧室：参考原图、精修图、随手拍成片都在仓库里 |
| 黑粉哥特小龙 | Goth Black Pink Baby Dragon | 中东客厅：对照成片在；参考场景标明为 AI 生成，不是实拍 |
| 吸血鬼黑猫 | Vampire Goth Black Cat | 日本书桌的完整对照还没配齐。中东客厅另有一组已放入预设的成片，参考场景同样标明为 AI 生成 |

<figure>
  <img src="public/presets/products/bunny.jpg" alt="黑红哥特兔：黑毛、红耳衬、红眼睛、黑领结" width="240">
  <img src="public/presets/products/cat.png" alt="吸血鬼黑猫：黑蕾丝、白眼睛、蝙蝠翼和黑领结" width="240">
  <img src="public/presets/products/dragon.png" alt="黑粉哥特小龙：黑身、粉吻、粉角和翅膀上的星星" width="240">
  <figcaption>三件预设商品，从左到右：黑红哥特兔、吸血鬼黑猫、黑粉哥特小龙。名称以 <code>lib/presets.ts</code> 为准。</figcaption>
</figure>

## 它解决什么问题

- 海外用户对精修图和 AI 图更敏感。图越像广告，越容易被一眼判假。
- 商家缺少海外实拍能力。请外模、借场地，成本和周期都高。
- 通用生图既不像当地生活，也不容易保住毛绒的外形、颜色和五官。
- 跨市场投放容易踩文化禁忌。演示里用的例子，是中东场景里不该出现酒和酒杯。

粗糙相机做的是「真实感风格」：画面留着随手拍的构图、光线和生活细节。成片写入 AI 生成标识，不伪造拍摄元数据，也不写买家秀、开箱或评价口吻的文案。不做有人出镜。

## 知乎在其中起什么作用

场景该有什么、该避开什么，不是模型当场想象的。演示里的档案，来自知乎上海外华人、留学生、外贸人的公开分享，整理进仓库后供页面引用。

- **场景档案。** 按市场整理「要有」和「避开」，并把画面里的具体细节对应到知乎回答。中东客厅里的分体空调、墙上的家庭照片、托盘里的小杯茶，都可以点回原回答。页面标明这是搜索摘要，不是全文；摘要为演示整理，不代表原作者立场。
- **文化规则。** 同样来自这些经验。中东客厅的草稿若出现红酒杯，会被拦下，改成小杯茶、咖啡和椰枣，并附上相关知乎摘录。
- **知识缺口。** 巴西市场目前没有足够的实景档案。演示不会出图，而是打开知乎首页，把预填问题复制到剪贴板，由使用者自己决定是否提问。不会通过接口自动发帖，也不会把生成图发到知乎。

这样，已经整理好的海外经验可以直接给出海商家看；页面上的链接由使用者点击打开。档案不够的市场，则把新问题留在使用者自己手里。界面上「已有卖家订阅档案」这类数字标着「演示数据」，不是统计结果。

摘录正文在 [`lib/zhihu.ts`](lib/zhihu.ts)，采集范围和限制写在 [`docs/zhihu-knowledge/SOURCE-LOG.md`](docs/zhihu-knowledge/SOURCE-LOG.md)。全文抓取当时没有拿到正文，所以界面只用搜索摘要。

<figure>
  <img src="public/plan/05-home-zhihu.jpg" alt="首页知乎档案区：左侧说明场景档案和文化规则，右侧是三条搜索摘要；下方是红酒杯草稿和去掉酒杯后的成片">
  <figcaption>首页「知乎档案」和「文化审查」。右侧卡片标着「知乎 · 搜索摘要」，并链回原问题。</figcaption>
</figure>

## 两个页面

演示有首页和工作台。运行时不调用生成模型，也不请求知乎接口。能选的，只有已经放进预设的素材；其余显示为即将支持，或因为没有成片而不出现在列表里。

### 首页

先看主张和对照。主视觉可以拖动分隔线：左边是常见的精修电商图，右边是按参考照片做成的随手拍，左下角是参考原图。往下是工作原理、知乎来源、文化审查，以及 PlushThis 的案例对照。

<figure>
  <img src="public/plan/01-home-hero.jpg" alt="RawCam 首页：左侧是口号「商品是真的，场景也该是真的」，右侧是可拖动的精修图与随手拍对比，左下角是参考原图">
  <figcaption>首页。分隔线左边是精修图，右边是 RawCam 成片，左下角缩略图是参考原图。</figcaption>
</figure>

<figure>
  <img src="public/plan/06-home-cases.jpg" alt="首页案例条：黑红哥特兔的美国卧室、吸血鬼黑猫的中东客厅、黑粉哥特小龙的中东客厅，每组都是精修图和 RawCam 图并排">
  <figcaption>首页案例条，三组都来自 <code>PRESET_SHOTS</code>。中间和右边两组的说明写着「参考场景为 AI 生成」。</figcaption>
</figure>

### 工作台

三栏。左栏选择商品、目标市场、场景和参考照片；出镜方式里只有「无模特」可选，「手持」和「真人」标为即将支持。中间对照精修图和 RawCam 成片，并保留参考原图。右栏是知乎场景档案和出处，摘录旁标明「搜索摘要」。

渠道裁切没有单独的预览静图。右上角「导出」里，TikTok（9:16）和 Pinterest（2:3）默认勾选，Meta（1:1）可选。打包内容是所选渠道的 JPEG、双语文案和审核报告。JPEG 在浏览器里裁切编码，去掉原始 EXIF，写入 IPTC `DigitalSourceType=trainedAlgorithmicMedia`，画面上带 `RawCam · AI-generated`。

当前市场列表里能选的是美国、中东，以及用来演示知识缺口的巴西。日本的参考图已经在仓库里，但没有配齐成片，所以日本不会出现在可选市场里。点「生成场景图」后，工作台播放大约 8 秒的十步演示：商品解析、场景档案、检索实拍、参考打分、风格抽取、文化风险检查、场景生成、商品保真校验、粗糙化、文案导出。这一步是按预设播放的进度，可以随时跳过，不会临时出一张新图。

<figure>
  <img src="public/plan/02-studio-us.jpg" alt="工作台三栏：左侧选中黑红哥特兔和美国卧室参考图，中间是精修图与 RawCam 的分隔对比，右侧是美国卧室的知乎场景档案">
  <figcaption>美国卧室工作台。左栏是商品、市场和参考照片，中间是对照，右栏是知乎出处。</figcaption>
</figure>

<figure>
  <img src="public/plan/03-studio-me.jpg" alt="中东客厅工作台：中间对比精修图和放进客厅的小龙，画面上有蓝点，右侧列出四条知乎出处；参考图说明写着 AI 生成、非实拍">
  <figcaption>中东客厅工作台。蓝点对应右栏的知乎摘录。左栏注明这张参考场景由 AI 生成，不是实拍。</figcaption>
</figure>

<figure>
  <img src="public/plan/04-culture-check.jpg" alt="生成过程停在第 6 步文化风险检查：左边草稿茶几上有红酒杯并标为已拦截，右边是只有小杯茶和椰枣的合规成片">
  <figcaption>文化风险检查。草稿被标成「已拦截 · 涉酒禁忌」，右边是去掉酒杯后的成片。这一步可以跳过。</figcaption>
</figure>

## 三个例子

下面只写仓库里真有的图。成片是事先做的图生图：以参考画面为底，把商品换进去，保留原来的构图和光线。应用自己不会再调用模型。

### 1. 黑红哥特兔 × 美国卧室

参考图是团队成员的手机实拍：铜床架、没铺平的缎面被子，一只玩偶靠着枕头。RawCam 成片沿用这张照片的角度和光线，把床上的玩偶换成黑红哥特兔。精修图是另一套布置过的卧室，用来和随手拍对照。

<table>
  <tr>
    <td><img src="public/presets/real/ref-us-bed.jpg" alt="美国卧室参考原图：铜床架、米色缎面被子、一只玩偶靠着白枕头"></td>
    <td><img src="public/presets/real/bunny__us-bed__polished.jpg" alt="黑红哥特兔的精修图：兔子坐在布置过的床上，旁边有台灯和吉他"></td>
    <td><img src="public/presets/real/bunny__us-bed__rough.jpg" alt="黑红哥特兔的 RawCam 成片：同一只兔子坐在参考照片那张没铺平的床上"></td>
  </tr>
</table>

*从左到右：参考原图（团队成员的手机实拍）、精修图、RawCam 成片。成片保留铜床架、褶皱被子和俯拍角度。*

### 2. 黑粉哥特小龙 × 中东客厅

这组用来演示文化审查。参考场景在素材里标明为「AI 生成（seedream_5.5），非实拍」，界面上也会写「这张参考场景由 AI 生成，非实拍」。画面里能对上知乎摘录的细节，包括墙上的分体空调、家庭照片，以及托盘里的小杯茶、咖啡壶和椰枣。

被拦住的草稿把红酒杯放在茶几上。通过检查的成片去掉酒杯，小龙放在地毯上，茶几仍是茶、咖啡和椰枣。

<table>
  <tr>
    <td><img src="public/presets/real/ref-me-living.jpg" alt="中东客厅参考场景：分体空调、家庭照片、茶几上的小杯和咖啡壶。素材标明为 AI 生成，不是实拍"></td>
    <td><img src="public/presets/real/dragon__me-living__polished.jpg" alt="黑粉哥特小龙的精修图：小龙坐在另一套布置过的客厅茶几上"></td>
    <td><img src="public/presets/real/dragon__me-living__rough.jpg" alt="黑粉哥特小龙的 RawCam 成片：小龙放在参考客厅的地毯上，茶几上没有酒杯"></td>
  </tr>
</table>

*从左到右：参考场景（素材标明为 AI 生成，不是实拍）、精修图、通过文化检查的成片。*

<figure>
  <img src="public/presets/real/me-living__alcohol.jpg" alt="被拦截的草稿：同一间客厅里，茶几上多了两只红酒杯，小龙坐在沙发上" width="420">
  <figcaption>文化审查用的草稿，不是交付图。茶几上的红酒杯会按中东涉酒规则被拦下。</figcaption>
</figure>

首页案例条里还有一组已经写进预设的对照：吸血鬼黑猫放进同一间中东客厅。参考场景同样是上面这张、标明为 AI 生成的画面，不是日本书桌，也不是实拍。

<table>
  <tr>
    <td><img src="public/presets/real/cat__me-living__polished.jpg" alt="吸血鬼黑猫的精修图：猫坐在布置过的茶几上，旁边有咖啡杯和椰枣"></td>
    <td><img src="public/presets/real/cat__me-living__rough.jpg" alt="吸血鬼黑猫的 RawCam 成片：猫坐在中东客厅沙发上，茶几仍是小杯茶和咖啡壶"></td>
  </tr>
</table>

*吸血鬼黑猫 × 中东客厅。左为精修图，右为放进参考场景的成片。参考场景标明为 AI 生成。*

### 3. 吸血鬼黑猫 × 日本书桌

这组还没有完整对照。仓库里有三张日本参考图，说明文字分别是墙角小书桌、挨着床的书桌、转角书桌；来源栏仍写着「来源待确认」。其中墙角那张的桌面是空的。没有 `cat__jp-desk__rough.jpg`，`PRESET_SHOTS` 里也没有日本书桌的成片，所以不能把它说成已经做完的前后对比。

日本参考图可以和知乎场景档案一起看当地细节。因为没有配齐成片，工作台的市场列表里目前没有日本。

<table>
  <tr>
    <td><img src="public/presets/real/ref-jp-nook.jpg" alt="日本墙角参考图：空着的木桌、搁板、纱帘和一把椅子"></td>
    <td><img src="public/presets/real/ref-jp-bedroom.jpg" alt="日本卧室书桌参考图：书桌挨着床，旁边是收纳柜，电线露在外面"></td>
    <td><img src="public/presets/real/ref-jp-corner.jpg" alt="日本转角书桌参考图：咖啡机、台历、木搁板和抽屉柜"></td>
  </tr>
</table>

*日本参考图，从左到右：墙角小书桌（桌面是空的）、卧室书桌、转角书桌。来源待确认。三张都还没有对应的 RawCam 成片。*

仓库里另有一张吸血鬼黑猫的精修静物 `public/presets/real/cat__jp-desk__polished.jpg`。它没有配对的随手拍成片，也没有登记进 `PRESET_SHOTS`，所以不是这组的完成对照。这里不再把那张精修图当成日本书桌的结果来展示。

## 技术实现

演示基于 Next.js 与 React。商品图、参考图、成片、文案、场景档案和文化规则都来自仓库里的预设。成片事先用图生图做好：以参考画面为底，只把商品换进去。

点生成时播放的十步，是本地进度动画。知乎链接由使用者点击打开，提问由使用者在知乎页面提交。

校验脚本会检查关键路由、中东涉酒规则，以及导出图是否写入 AI 标识：

```bash
npm ci
npm run lint
npm run verify
npm run build
```

`npm run dev` 只用于在本机查看这份走查，不是对外的演示地址。

## 现在做到哪一步

这次提交的是可走查的演示。

已经能在预设里走通的：

- 首页的拖动对照、知乎摘录和文化审查说明。
- 工作台里三组成片：黑红哥特兔 × 美国卧室、黑粉哥特小龙 × 中东客厅、吸血鬼黑猫 × 中东客厅。后两组的参考场景标明为 AI 生成。
- 中东涉酒草稿的拦截说明。
- 巴西知识缺口：不出图，打开知乎并复制预填问题。
- 导出 JPEG 时去掉原始 EXIF，写入 AI 生成标记，画面带 `RawCam · AI-generated`。

还没有接上、也不要当成已经上线的：

- 运行时不调用大模型，也不请求外部图库。
- 不接入知乎登录，不通过接口向知乎发布任何内容，也不会把生成图发到知乎。
- 没有在线 RAG，没有自动发帖。
- 不做有人出镜，不做买家秀、开箱或虚假评价。
- 日本书桌没有完整的前后对照；墙角参考图的桌面仍是空的。
- 仓库里没有单独保存的渠道裁切静图。裁切发生在浏览器导出时。
- 更早的计划稿里写过的 OAuth、在线模型、知识库 RAG，属于计划，不是这份走查已经做到的事。

[`docs/PRD.md`](docs/PRD.md)、[`docs/SIMULATION.md`](docs/SIMULATION.md)、[`docs/PRD-粗糙相机.md`](docs/PRD-粗糙相机.md) 和 [`docs/产品说明计划书.md`](docs/产品说明计划书.md) 是更早的计划或走查记录。和本页冲突时，以本页和 `lib/presets.ts` 为准。

## English

RawCam is a walkthrough for placing a real product photo into a local-looking scene, using Zhihu posts by people who have lived or worked overseas as the source of “what should be in the frame” and “what to avoid.” The demo shop is PlushThis. The line is: the product is real, and the scene should feel real too.

Finished preset pairs are the black-and-red goth bunny in a US bedroom (the reference is a teammate’s phone photo), the black-and-pink goth dragon in a Middle East living room, and the vampire black cat in that same living room. The living-room reference is labeled AI-generated in the asset, not a photograph. A wine-glass draft of the dragon scene is kept only as the blocked example. The vampire black cat on a Japanese desk does not have a finished before/after; the nook desk photo is still empty, and Japan is not a selectable market until a shot exists.

Nothing here calls a model or the Zhihu API at runtime. There is no login, no online retrieval, and no auto-posting. Exports are cropped in the browser, stripped of camera EXIF, and marked `trainedAlgorithmicMedia` plus an on-image `RawCam · AI-generated` label. This repository is not a hosted demo.
