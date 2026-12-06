# 粗糙相机 RawCam

**在线体验**：https://shgael1q6q79u5kkcdit5.apigateway-cn-shanghai.volceapi.com/ （首页）· [工作台](https://shgael1q6q79u5kkcdit5.apigateway-cn-shanghai.volceapi.com/studio/)

部署：火山引擎 veFaaS 静态站点（华东2 上海），`next build` 静态导出到 `out/` 后由 `vefaas deploy` 发布。

方案二为商品实景素材提供三栏工作台。左栏设置场景与渠道，中央对照 AI 样板间和带当地生活细节的演示图，右栏预览渠道裁切和双语文案。原图、文案和知乎搜索摘要来自仓库中的演示素材。

## 本地运行

```bash
npm ci
npm run dev
```

打开 [本地工作台](http://127.0.0.1:4327)。在 1440 × 900 桌面视口，左右栏独立滚动，生成按钮固定在左栏底部。所有预设直接在浏览器中演示。

## 预设演示

演示不接任何模型，所有画面都来自预设，用户只能在预设里选：

| 选项 | 预设 |
| --- | --- |
| 商品 | 黑红哥特兔（已有成片）；PlushThis 的吸血鬼黑猫、黑粉哥特小龙（成片待生成，显示「待生成」） |
| 目标市场 | 美国有真实参考照片；日本、中东暂无真实参考照片，只展示知乎场景档案；巴西没有档案，只能去知乎提问 |
| 真实参考照片 | 一张真实的手机随手拍：铜床架、没铺平的缎面被子、玩偶靠着枕头 |
| 场景、出镜方式 | 只开放有素材的选项，其余显示为「即将支持」 |

画布左右对比同一商品的「精修图」和「RawCam 粗糙图」，左下角是参考原图。成片用图生图模型离线生成：以参考原图为底，只把商品换进去，保留构图、光线和随手拍的质感，不再叠加模糊、发黄之类的滤镜。

新增一组成片：把 `<商品>__<参考图>__rough.jpg` 和 `<商品>__<参考图>__polished.jpg` 放进 `public/presets/real/`，再在 `lib/presets.ts` 的 `PRESET_SHOTS` 里加一行。生成按钮播放约 8 秒的十步演示流水线，可以随时跳过。

## 渠道与导出

TikTok（9:16）和 Pinterest（2:3）默认勾选，Meta（1:1）可选。右上角「导出」菜单选择渠道后，打包所选渠道的 JPEG、文案和审核报告。

JPEG 由浏览器裁切并编码，移除原始 EXIF，写入 IPTC `DigitalSourceType=trainedAlgorithmicMedia`，并带有 AI 生成标记。场景是本地预生成演示图。运行时使用仓库内素材，知乎链接由用户点击打开，提问由用户在知乎页面提交。

## 校验

```bash
npm run lint
npm run verify
npm run build
```

现有知识资料可在 [知乎档案](docs/zhihu-knowledge/) 查阅。旧版走查过程与截图保存在 [演示说明](docs/SIMULATION.md) 和 [截图目录](docs/screenshots/)。
