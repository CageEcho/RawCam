# SOURCE-LOG — RawCam 知乎知识采集（2026-12-05 Asia/Shanghai）

## 方法与限制

| 步骤 | 结果 |
|---|---|
| WebSearch | 可用；返回标题、URL、正文片段 |
| WebFetch `www.zhihu.com` / `zhuanlan.zhihu.com` | **全部 HTTP 403**（站点拒绝 fetch 提供商） |
| curl 同 URL（含 Browser UA） | **全部 HTTP 403**（响应体约 674 bytes） |
| 登录 / 开放平台 API / 批量爬取 | **未使用**（按任务要求） |

因此：所有 `excerpt` 均为 **WebSearch snippet**，`excerpt_status: search_snippet`。未编造任何 URL、标题、问题 ID 或未出现在搜索结果中的句子。无法在本地核对全文时，优先保留「问题/专栏页确实存在」的 URL，弱摘录降权或不写入 features。

**浏览器核验**：本 Bot 无桌面浏览器；完整正文需人工或带浏览器的 Agent 打开。见文末 `NEEDS_BROWSER`。

---

## 场景档案用量

| Profile 文件 | 来源条数（写入 YAML） | 硬视觉细节密度 | 备注 |
|---|---:|---|---|
| `profiles/us_bedroom.yaml` | 6 | 高（地毯/百叶窗/壁柜清单） | 主锚点 p/28740509 |
| `profiles/us_outdoor.yaml` | 5 | 中高（后院 BBQ/草坪） | scene=`backyard_bbq`，非纯阳台 |
| `profiles/jp_desk.yaml` | 6 | 高（无家具/无灯/窗帘短） | |
| `profiles/jp_rental.yaml` | 6 | 高（LDK/玄关/网图不可信） | |
| `profiles/me_living.yaml` | 5 | **偏低** | 公寓+沙尘+禁酒禁猪；软装薄 |
| `profiles/me_studio.yaml` | 5 | 中（studio/合租/空调/煤气瓶） | 作为 me_other |

---

## 文化规则用量

| Rule 文件 | level | 来源条数 |
|---|---|---:|
| `rules/me_alcohol.yaml` | high | 5 |
| `rules/me_pork.yaml` | high | 4 |
| `rules/me_left_hand.yaml` | medium | 3 |
| `rules/me_religious_imagery.yaml` | high | 3 |
| `rules/jp_shoes_indoors.yaml` | medium | 3 |
| `rules/us_no_outdoor_laundry.yaml` | medium | 3 |

---

## 候选 URL 逐条日志

图例：`PASS`=写入某 YAML；`PASS-TITLE`=仅确认题面存在、摘录弱；`DROP`=未用于档案/规则（过泛、错市场、或无可用细节）。

### 美国

| URL | 如何发现 | Fetch | 摘录来源 | 判定 |
|---|---|---|---|---|
| https://www.zhihu.com/question/10463730509 | WebSearch「美国人家里真实是什么样 site:zhihu.com」 | 403 | search snippet（二层 house、草坪、木结构） | PASS → us_bedroom, us_outdoor |
| https://www.zhihu.com/question/305341854 | 同上 / 「有哪些事情是你去到美国才知道的」 | 403 | search snippet（前后院、烘干机、烧水） | PASS → us_bedroom, us_outdoor, us_no_outdoor_laundry |
| https://www.zhihu.com/question/427396182 | WebSearch 美国真实生活环境 | 403 | search snippet（社区/Potluck；山居篇幅多） | PASS → us_bedroom（弱） |
| https://zhuanlan.zhihu.com/p/28740509 | WebSearch「美国留学租房 卧室 地毯」 | 403 | search snippet（地毯、百叶窗、灯） | PASS → us_bedroom **核心** |
| https://www.zhihu.com/question/38387952 | WebSearch「在美国买房装修」 | 403 | search snippet（圆角墙、窗套） | PASS → us_bedroom |
| https://www.zhihu.com/question/23742092 | WebSearch 院子晾衣 | 403 | 题面确认；回答细节部分来自关联问答 | PASS-TITLE / 关联用 q/429914363 |
| https://www.zhihu.com/question/429914363/answer/1609380670 | WebSearch 阳台晾衣服 | 403 | search snippet（社区禁晾衣统计） | PASS → us_outdoor, us_no_outdoor_laundry |
| https://www.zhihu.com/question/20729178 | WebSearch 烘衣机 | 403 | search snippet（晒衣绳禁令） | PASS → us_no_outdoor_laundry |
| https://www.zhihu.com/question/532529416/answer/2508028380 | WebSearch 美国 BBQ 后院 | 403 | search snippet（10 次里 9 次后院烧烤） | PASS → us_outdoor **核心** |
| https://zhuanlan.zhihu.com/p/21579375 | WebSearch BBQ 攻略 | 403 | search snippet（后院/小区烤架/树荫） | PASS → us_outdoor |
| https://zhuanlan.zhihu.com/p/18578659848 | WebSearch 真实美国生活 | 403 | 宏观生活，少卧室道具 | DROP |
| https://www.zhihu.com/question/591716854/answer/2953789993 | WebSearch | 403 | 工时/护工生活，无室内道具 | DROP |
| https://www.zhihu.com/question/39251596 | WebSearch 美式装修 | 403 | 国内美式装修案例，非在美生活 | DROP |

### 日本

| URL | 如何发现 | Fetch | 摘录来源 | 判定 |
|---|---|---|---|---|
| https://zhuanlan.zhihu.com/p/584539858 | WebSearch「在日本租房 真实」 | 403 | search snippet（无家具、睡地、窗帘短、看房拍照） | PASS → jp_desk, jp_rental **核心** |
| https://zhuanlan.zhihu.com/p/118683897 | WebSearch 自己买家具 | 403 | search snippet（空荡、无灯） | PASS → jp_desk |
| https://zhuanlan.zhihu.com/p/403036728 | WebSearch 公寓平面图 | 403 | search snippet（LDK、玄关脱鞋、无家具、阳台） | PASS → jp_desk, jp_rental, jp_shoes |
| https://zhuanlan.zhihu.com/p/39669614 | WebSearch 家具购置 | 403 | search snippet（ニトリ床垫） | PASS → jp_desk |
| https://zhuanlan.zhihu.com/p/40302248 | WebSearch 大阪租房硬件 | 403 | search snippet（2DK、未装窗帘） | PASS → jp_desk |
| https://zhuanlan.zhihu.com/p/38170893 | WebSearch 置办家具家电 | 403 | search snippet（只带空调、先买床垫） | PASS → jp_desk |
| https://zhuanlan.zhihu.com/p/466933750 | WebSearch 日本租房避坑 | 403 | search snippet（网图不可信、隔音差） | PASS → jp_rental |
| https://zhuanlan.zhihu.com/p/546307544 | WebSearch 留学租房指南 | 403 | search snippet（高层拉窗帘、无洗衣机位） | PASS → jp_rental |
| https://www.zhihu.com/question/34717001/answer/110694365 | WebSearch 进屋脱鞋 | 403 | search snippet（玄关高低差） | PASS → jp_rental, jp_shoes |
| https://www.zhihu.com/question/384463839 | WebSearch 家居细节玄关 | 403 | search snippet（下沉玄关） | PASS → jp_shoes |
| https://www.zhihu.com/question/28092884 | WebSearch 日本租房经验 | 403 | 流程向，细节弱 | PASS（弱）→ jp_rental |
| https://www.zhihu.com/question/24228214 | WebSearch 日式卧室 | 403 | 偏设计方法论/伪标准批评 | DROP（防刻板） |
| https://zhuanlan.zhihu.com/p/396348534 等避坑文 | WebSearch | 403 | 费用/清扫费为主 | DROP |

### 中东

| URL | 如何发现 | Fetch | 摘录来源 | 判定 |
|---|---|---|---|---|
| https://www.zhihu.com/question/23995465 | WebSearch「迪拜家庭生活」 | 403 | search snippet（老城新城、沙尘落灰、公寓泳池） | PASS → me_living, me_studio |
| https://zhuanlan.zhihu.com/p/255182037 | WebSearch 迪拜年轻夫妇消费 | 403 | search snippet（studio、空调家具、煤气瓶） | PASS → me_living, me_studio **核心** |
| https://zhuanlan.zhihu.com/p/56793724 | WebSearch 迪拜禁忌 | 403 | search snippet（喝酒场所限制、禁食猪） | PASS → me_alcohol, me_pork, me_living |
| https://www.zhihu.com/question/577598912 | WebSearch 沙特出差 | 403 | search snippet（禁酒、禁猪肉、左手） | PASS → me_alcohol, me_pork, me_left_hand, me_religious, me_studio |
| https://zhuanlan.zhihu.com/p/86762955 | WebSearch 沙特旅游禁忌 | 403 | search snippet（禁酒、咖啡待客、左手） | PASS → me_alcohol, me_pork, me_left_hand, me_studio |
| https://zhuanlan.zhihu.com/p/390332304 | WebSearch 中东风俗禁忌出海 | 403 | search snippet（酒杯酒具禁、猪图案、宗教符号） | PASS → me_alcohol, me_pork, me_religious, me_living |
| https://www.zhihu.com/question/418948847 | WebSearch 亚马逊中东站 | 403 | search snippet（左手、六角星、不吃猪肉不喝酒） | PASS → me_alcohol, me_left_hand, me_religious, me_living |
| https://zhuanlan.zhihu.com/p/66469252 | WebSearch 迪拜养娃成本 | 403 | search snippet（两居租金区间） | PASS → me_studio |
| https://www.zhihu.com/question/309276898 | WebSearch 迪拜喝酒处罚 | 403 | 「许可场所可喝」——与 SA 不同，作对比参考，未单独建「迪拜可喝酒」正向规则 | DROP（防误导商品图） |
| https://zhuanlan.zhihu.com/p/293373930 | WebSearch 富人三餐 | 403 | 饮食猎奇，客厅细节弱 | DROP |
| https://zhuanlan.zhihu.com/p/68017348 | WebSearch 迪拜买房 | 403 | 样板间金灿，易强化刻板 | DROP |

### 巴西（缺口）与替代市场探针

| URL | 如何发现 | Fetch | 判定 |
|---|---|---|---|
| https://www.zhihu.com/question/27309552 | WebSearch「在巴西生活」 | 403 | **缺口证据**：有气候/朝向，无客厅家具五件套级细节 → `knowledge-gap-brazil.md` |
| https://www.zhihu.com/question/30784744 等 | 巴西留学贴士 | 403 | DROP（无室内道具） |
| https://www.zhihu.com/question/61127918 等澳洲租房 | 替代市场探针 | 403 | 流程/bond 多，客厅软装仍需另搜；**未建 au_living** |
| https://www.zhihu.com/question/36710483 英国租房 | 替代市场探针 | 403 | 防坑中介为主；**未建 uk_living** |

---

## 其他交付物

| 文件 | 说明 |
|---|---|
| `with-vs-without-profile.md` | 美卧室主对照 + 日租房辅对照 + 中东审查对照 |
| `knowledge-gap-brazil.md` | F25 预填提问文案（用户自发布） |
| `profiles/*.yaml` | 6 份场景档案 |
| `rules/*.yaml` | 6 条文化规则 |
| `_raw/*.html` | curl 403 残页（约 674B），仅作拦截证据，无正文 |

---

## 结论（给父 Agent）

1. **美、日**：公开摘录足够支撑「可点击溯源」的家具/光线/生活痕迹；适合嵌进现有麦岛灯 / 纸折灯演示。  
2. **中东**：**禁酒等高风险规则扎实**；**客厅软装偏薄**——`me_living` 诚实标注；第二场景用 `me_studio` 而非硬凑 majlis。  
3. **巴西**：适合 F25 缺口引导，不要伪造档案。  
4. **所有摘录需浏览器二次核验**后再上线给评委点开（防 snippet 截断/错答）。  
5. 本轮**未改 Demo 应用代码**。
