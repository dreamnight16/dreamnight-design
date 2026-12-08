# 原型筛选与保留决策

版本 1.0 · 2026-12-04 · 决策范围：DNDL2-lab、DNDL2-视觉实验、DNDL2-精修、DNDL2.0
原则：**提取能力，不拼接表面；选择一个主原型，不保留一群相似原型。**

---

## 1. 审查方法

- 真实浏览器：Edge headless + CDP 9222，1440×900；旧原型 14 页逐页载入、截图、统计字体/断图/横向溢出/交互节点。
- 证据：DNDL2-精修/audit/proto-*.png；contact sheet 为 proto-contact-sheet.png。
- 交互普查：统计 [data-open]、.is-open、a[href$=".html"]；旧原型全部 0 个展开节点，只有页面链接。
- 精修与 DNDL2.0 另行做点击、Esc、焦点、移动端与回归测试；证据在 DNDL2.0/regression/report.json。
- 评分只用于排序，不用于自动淘汰。一个原型在某一层弱，不代表它的能力没有价值；要看它解决了什么问题。

图例：● 成立 / ◐ 部分 / ○ 缺失。

---

## 2. 全部原型逐页审查

| 原型页 | 它实际解决的问题 | L0 | L1 | L2 | 主要缺口 | 决策 |
|---|---|:--:|:--:|:--:|---|---|
| lab/index | 用编辑网格解释“把信息放进空间”；四张实验卡 | ◐ | ○ | ◐ | 无透视、无视差、无原位展开；像浅色杂志目录 | 提取编辑网格与主张，页面退役 |
| lab/atlas | 绿色折面 + 标签，折纸/空间连续性 | ◐ | ◐ | ◐ | 折面是静态构图；无打开/返回；材质单一 | 能力并入四折屏风，页面退役 |
| lab/bench | 白色工单/复核台，工业信息密度 | ◐ | ○ | ◐ | 平面表格，无空间对象；与 exp/bench 重复 | 能力并入复测工作台，页面退役 |
| lab/media | 浅色封套陈列，封面艺术指导 | ◐ | ○ | ◐ | 画廊式排列，无空间关系；与 exp/media 重复 | 能力并入唱片封套，页面退役 |
| lab/references | 参考索引文档 | ○ | ○ | ○ | 文档页，不是界面；无交互 | 研究内容保留，页面退役 |
| exp/index | 深紫巨球 + 侧栏目录，宇宙尺度 | ◐ | ○ | ◐ | 通用暗色落地页；球体是背景不是对象；无打开 | 只保留“宇宙尺度”提示，页面退役 |
| exp/atlas | lab/atlas 的深色精修版 | ◐ | ◐ | ◐ | 与 lab/atlas 重复；仍无展开/返回 | 能力并入四折屏风，页面退役 |
| exp/field | 紫色波形 + 读数，计算美学 | ◐ | ◐ | ◐ | 是 HUD 仪表盘，不是空间物件；波形不承载信息结构 | 能力并入相位场/星图，页面退役 |
| exp/festival | 浅粉蓝丝带 + 节目单，同人气质 | ◐ | ○ | ◐ | 浅色另一套语言；节目单是列表，无行内展开 | 能力重写为夜场节目页，旧页退役 |
| exp/ledger | 白/青测量表，工业精密度 | ◐ | ○ | ◐ | 常规数据表；无空间/材质 | 能力并入测光簿，页面退役 |
| exp/bench | lab/bench 的深色变体 | ◐ | ○ | ◐ | 与 lab/bench 重复；无展开 | 能力并入复测工作台，页面退役 |
| exp/media | lab/media 的深色变体 | ◐ | ○ | ◐ | 与 lab/media 重复；无空间 | 能力并入唱片封套，页面退役 |
| exp/compare | 原型比较文档 | ○ | ○ | ○ | 文档页；结论已被本轮取代 | 归档，不再维护 |
| exp/research | 视觉参考库 | ○ | ○ | ○ | 31 张断图，依赖外部图片；违反低素材依赖 | 不进入 DNDL2.0；研究结论保留在文档 |
| 精修 site | 夜之装帧：六物件静物、双页原位展开、四折屏风、聆听室 | ● | ● | ◐ | 宇宙/计算/同人偏弱；无强度分层；语言页只声明 | **主原型** |
| DNDL2.0 site | 收敛候选：星图、四折材质、三档曝光、夜场节目、证据账本 | ● | ● | ◐ | Functional 仍是样张；ak-ui 幅度未逐字对齐；真机读屏未验 | 收敛基准，继续修 |

### 2.1 关键测量

- 14 个旧页面全部 fonts loaded、scrollW=1440；只有 exp/research 有 31 张断图。
- 14 个旧页面 [data-open]=0、.is-open=0；页面链接 3–16 个。说明旧原型以“换页/并列展示”为主，没有把“原位展开/返回”变成主交互。
- 精修 index：闭合影面 408.52×581.61（含透视投影）；布局锚点 70,105；face 380×560；展开后 face 380×560 + verso 430×560；Esc 后 open=0，焦点回物件。
- 精修 index：六物件、四折屏风、三张封套、语言样张；这是唯一同时具备“对象模型 + 原位展开 + 返回 + 材质”的原型。
- DNDL2.0：R03 anchorDelta=0；R04 四折材质 4 种、open 1、verso 430、Esc 回焦点；R05 三档曝光 dataset/bg/font/face 均变化；22/22 回归通过。

---

## 3. 为什么主原型是“精修”，不是最高分单页

如果只看单张画面，exp/index 的巨球最有冲击力，exp/festival 的同人气质最强，exp/field 的计算感最纯。但它们各自只解决一个审美问题：

- exp/index 的球体是背景，不是可打开的信息对象；没有空间交互。
- exp/festival 是一套独立的浅色语言；丝带和节目单没有进入统一对象模型。
- exp/field 是仪表盘；波形没有承担标题、目录、展开与返回。

精修不是最“炸”的单页，但它是唯一一个已经把**信息、交互、设计**放进同一套对象模型的原型：

1. 六个对象各自有尺寸、材质、坐标、编号、入口。
2. 点击对象，从对象位置展开双页；相邻对象退让、模糊、改变朝向，但不离场。
3. Esc/关闭沿原路返回，焦点回到触发对象。
4. 四折屏风把“目录”做成空间本身，而不是导航卡片。
5. 物件数据用 data-x/y/w/h/verso/dir/z/depth 驱动，能复用到不同产品。

因此选择精修作为收敛基准。不是因为它分数最高，而是因为它已经解决了收敛中最难的部分：**对象、展开、返回三件事是同一件事。**

---

## 4. 能力提取表

| 来源 | 提取的能力 | 在 DNDL2.0 中的落点 | 没有保留的表面 |
|---|---|---|---|
| 精修 index | 六物件静物、纸/箔/硫酸纸、原位双页、背景退让、物件切换带 | site/index.html；dndl2.css/js | 不改精修原件，复制后增量改造 |
| 精修 atlas | 四折不等宽屏风、折面展开 | site/atlas.html；新增纸/硫酸纸/磷光/箔四种材质 | 原始单一绿色折面 |
| 精修 media | 三张丝网印封套、聆听室、本地音频 | site/media.html | 不改封面构图，仅统一字体与版本 |
| 精修 language | 对象/表面/字体/构图/动作/复用矩阵、活样张 | site/language.html；待补“表达强度”章 | 只声明不证明的部分 |
| lab/index | 浅色编辑网格、“把信息放进空间”的论证 | intensity.html 的 Functional 曝光；ART_DIRECTION 构图章 | 四张等宽实验卡 |
| lab/atlas + exp/atlas | 折面作为空间连续性的图示 | atlas.html 四折；index 折面书 | 绿色单色折面、标签贴纸 |
| lab/bench + exp/bench | 工单、复核、工业信息密度 | index 复测工作台；Functional 参数表 | 白色整页工单 |
| lab/media + exp/media | 封套作为独立作品、封面艺术指导 | index 余光；media 三张封套 | 浅色画廊排列 |
| exp/field | 波形/相位/计算读数 | index 相位场；星图程序化读数 | 紫色 HUD 仪表盘 |
| exp/festival | 巨型错位标题、丝带、节目单 | festival.html 夜场；三条右偏新月声带 | 浅粉蓝另一套语言、无展开列表 |
| exp/ledger | 测量表、条件列、精度标记 | index 测光簿；trace 账本 | 常规数据表整页 |
| exp/index | 宇宙尺度、深色场 | index 星图与暗场 | 巨球背景 + 侧栏落地页 |
| lab/references、exp/compare、exp/research | 参考研究方法与索引 | 参考研究文档、ART_DIRECTION 第 8 节 | 文档页本身；exp/research 的 31 张外链图 |

---

## 5. 保留 / 退役清单

### 5.1 保留为主语言（DNDL2.0/site）

- index.html：主封面、六物件、原位双页、星图、物件切换带。
- atlas.html：四折屏风、四种材质、折面原位展开。
- media.html：三张封套、聆听室、本地 wav。
- language.html：语法样本、活样张（待补表达强度章）。
- intensity.html：同一物件三档曝光（Functional / Expressive / Artistic）。
- festival.html：夜场节目单、行内展开、同人气质。
- trace.html：证据账本、需求追踪、前后对比。
- notes.html、references.html：研究记录与参考索引（图片已本地化）。
- font-test.html：字体测试页，不作为主链。

### 5.2 保留为证据，不进入主链

- DNDL2-lab 全部 5 页。
- DNDL2-视觉实验 全部 9 页。
- DNDL2-精修 原件（作为收敛前基线，不修改）。
- 旧页面不删除；只从 DNDL2.0 导航中移除，避免用户误入竞争风格。

### 5.3 退役理由

- 重复：lab/atlas 与 exp/atlas、lab/bench 与 exp/bench、lab/media 与 exp/media 是同一能力的深浅两版；保留两版只会增加维护成本。
- 不可扩展：exp/index 的巨球是单张背景，无法承载目录/详情/返回；exp/field 的 HUD 是单页仪表盘，无法承载多对象空间。
- 依赖外部：exp/research 31 张断图；不满足低素材依赖，也不能作为可分发原型。
- 文档不是界面：lab/references、exp/compare、exp/research 是研究资料，不应占据产品导航。

---

## 6. 辅助实验的边界

DNDL2.0 中保留三个“辅助实验”，但它们不是竞争主题：

1. **intensity.html**：证明三档曝光是同一语法，不是三套 Token。它是方法论页，不是产品首页。
2. **festival.html**：证明 Artistic 曝光可以承载同人企划。它使用同一套字体角色、印刷装置、原位展开；不是浅色 festival 的复刻。
3. **trace.html**：证明需求可以被证据追踪。它是交付文档的可视化，不是设计风格。

除这三页外，不再新增相似原型。任何新页面必须回答：它证明了哪条尚未被证明的 L0/L1/L2？如果只是“另一种好看”，不立项。

---

## 7. 收敛前后对比

| 维度 | 收敛前 | 收敛后 |
|---|---|---|
| 视觉语言 | lab 浅色编辑、exp 深紫/浅粉/白青、精修深绿印刷，多套并存 | 一个“夜之装帧”语法；纸/硫酸纸/磷光/箔四种材质 |
| 对象模型 | 多数页面是卡片/表格/画廊；无统一坐标 | 六物件 + 四折 + 节目单 + 样本，全部有位置/尺寸/材质 |
| 交互 | 旧原型 0 个展开节点，主要换页 | 原位展开、背景退让、Esc 返回、焦点归位；22/22 回归 |
| 字体 | 系统宋体为主，DN Serif 未实际使用 | Noto Serif/Sans SC 子集 + Oswald/Plex Mono；四字族职责 |
| 表达强度 | 无分层，靠不同页面换风格 | Functional / Expressive / Artistic 三档，同一对象模型 |
| 二次元 | 票根/竖排日文局部 | 节目单、票根、书脊、版号、同人厂牌；整体艺术指导 |
| 宇宙/计算 | 背景球体、静态 SVG | 程序化星图 + 相位场 + 仪器读数 + 轨道 |
| 素材依赖 | exp/research 31 张外链图；site 20.1MB | 全本地；4.94MB / 45 files；OFL 字体子集 |

截图：trace.html 的 before/after 区块；DNDL2.0/site/assets/proof/before-index.png、after-index.png、before-index-open.png、after-index-open.png。

---

## 8. 决策记录

- D-01：主原型选精修，不选 exp/index。理由：只有精修同时具备对象、原位展开、返回。
- D-02：不保留 exp/atlas、exp/bench、exp/media 作为独立页面；能力并入 atlas/index/media。
- D-03：exp/festival 的同人气质保留，但浅色语言不保留；重写为夜场。
- D-04：exp/field 的计算美学保留，HUD 仪表盘不保留；并入相位场与星图。
- D-05：lab/index 的编辑网格保留为 Functional 曝光的参考，不保留四张等宽卡片。
- D-06：exp/research 因 31 张断图与外部依赖，不进入主链；参考结论保留在文档。
- D-07：旧原型不删除，只退役导航；满足“不覆盖已确认重要原型”的变更控制。
- D-08：DNDL2.0 是收敛候选，不是正式发布；需用户确认后才能称为 DNDL 2.0 正式规范。

---

## 9. 证据

- 旧原型 14 页截图：DNDL2-精修/audit/proto-*.png。
- Contact sheet：DNDL2-精修/audit/proto-contact-sheet.png。
- 精修基线截图：DNDL2-精修/audit/font-index.png、font-index-open.png、font-atlas.png、font-atlas-paper3.png。
- 收敛后截图：DNDL2-精修/audit/converge-*.png；DNDL2.0/regression/*.png。
- 回归报告：DNDL2.0/regression/report.json。
- 需求追踪：DESIGN_TRACEABILITY.md、site/trace.html。
