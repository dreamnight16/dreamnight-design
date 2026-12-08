# CHANGELOG / DNDL 2.0

所有需求变更、方案淘汰、实现替换与证据更新都记录在这里。
本轮原则：**减少的是方案数量，不是需求数量；统一的是设计语言，不是所有产品的外观。**

---

## 1.2 — 2026-12-04（收敛候选）

### 需求基线

- REQUIREMENTS_BASELINE 升为 1.2。
- L1-01 视差证据更新：6 个物件深度层 18/11 px + 5 个 [data-par] 层；实测单层极值位移 29.4–55.6 px；world rotateY 约 2.1°、rotateX 约 1.2°。
- L1-11 字体证据更新：Noto Serif/Sans SC 子集 + Oswald（DN Narrow）+ IBM Plex Mono（DN Mono）；移除 SimSun 依赖。
- L1-17 仍为部分满足：保留 ak-ui 派生的 [data-depth]/CSS 变量/RAF/pointerleave/reduce-motion 控制器，但视差幅度 18/11 小于 ak-ui 130/70；不冒充逐字复用。
- E-03 更新：字体为 OFL 子集，覆盖站点 1182 个唯一字符（962 CJK）；素材全部本地化。
- L3-06 从“系统宋体方案”改为“显示宋体由 OFL 子集承担”；不删除 L3 条目，只标记淘汰理由。
- 差距摘要第 6 条改为“已对照 ak-ui，但仍非逐字复用”；第 7 条改为“22 项回归已过，真机读屏待验”。

### 视觉与交互

- 指针视差从 11/7 px 提升到 18/11 px；world scene 从 1.0/0.8 提升到 1.4/1.1。
- 主页新增程序化星图：176 颗星、六点星座、三条轨道、指针读数、26 px 环/刻度/编号；种子固定 20261204，低素材依赖。
- 四折屏风新增四种材质：纸（暖米、纤维、深墨字）、硫酸纸（半透明、竖纹）、磷光（近黑、薄荷扫描线）、箔（深底、虹彩边、光谱斜光）。
- 新增 intensity.html：同一物件三档曝光（Functional / Expressive / Artistic），共享 face 380×540 + verso 400×540、原位展开与返回路径。
- 新增 festival.html：夜场同人节目单，164 px 双行标题、三条右偏新月声带、纸面节目单、行内展开、键盘/Esc/深链。
- 主页 mast 导航改为 语法 / 强度 / 证据 / 目录；页脚补表达强度、需求证据。
- language.html 补“三档曝光，一套语法”章节（07 Exposure），与 intensity.html 互链。
- trace.html：43 条锁定要求 + 10 条 L3 决议；统计改为 53 总条目 / 24 已满足 / 19 部分满足 / 0 待验证；前后对比区块使用 before-index/after-index。

### 字体与素材

- 原 serif/sans 子集字形不足（756）；language 缺 108 字、notes 缺 165 字。用 NotoSerifSC-VF / NotoSansSC-VF 重新子集化站点全部字符，输出 serif-full.woff2（438,688 B）与 sans-full.woff2（333,916 B），替换 site/assets/fonts。
- 字体栈从 SimSun 优先改为 DN Serif (Noto Serif SC) 优先；sans 为 DN Sans (Noto Sans SC) 优先。
- notes/references 的 20 张外链/审计图改为 site/assets/evidence 本地 jpg（max 1100 px，q82，约 1.9 MB）。
- proof 图 15 张 PNG 转 JPEG（max 1300 px，q84）；trace 引用同步改 .jpg，删除原 PNG。
- site/assets 从 20.1 MB / 多数 PNG 降到 4.94 MB / 45 files；满足低素材依赖阈值 <12 MB。
- 旧原型 exp/research 仍有 31 张外链断图；不进入 DNDL2.0 主链。

### 工程与回归

- tools/regression.mjs 修正：
  - R02 从 computed transform 改为读取 --par-x/--par-y/--dx/--dy，实测 11/11 层变化。
  - R03 从透视投影 AABB 改为布局锚点 offsetLeft/Top/Width/Height，实测 anchorDelta=0。
  - R05 选择器从 .ix-tabs 改为 .ix-switch。
  - R07 行数改 .tr-row:not([hidden])；展开测量改 .tr-detail。
  - R12 文本空白归一化；placeholder 正则避免误伤“占位置”。
  - R13 先 document.fonts.load 再 check。
- 最终回归 22/22 PASS；报告 DNDL2.0/regression/report.json；截图 8 张。
- 字体四套实际加载（DN Serif/DN Sans/DN Narrow/DN Mono）；九页无断图、无横向溢出；移动九页 scrollW=390；减少动态下仍可打开/返回。

### 文档

- 新增 DESIGN_TRACEABILITY.md：43 条锁定要求 + 10 条 L3；24 已满足 / 19 部分满足 / 0 待验证；7 项未解决问题；证据索引。
- 新增 ART_DIRECTION.md：统一艺术指导“夜之装帧”，五条语法、材质/字体/色彩/空间/运动规则、三档曝光、参考方法、反模式与验收。
- 新增 PROTOTYPE_DECISIONS.md：14 个旧原型逐页审查、能力提取、保留/退役清单、收敛前后对比、D-01–D-08 决策。
- 新增 REGRESSION.md：22 项回归、测量、截图、残余风险。
- 新增本 CHANGELOG。
- REQUIREMENTS_BASELINE 1.2 未改动任何 L0/L1/L2 原文；只更新 Status/Implementation/Evidence/Risk 与差距摘要。

---

## 1.1 — 2026-12-04（证据与状态校正）

- trace.js 中 L2-01 与 E-02 从 partial/pending 改为 done；L2-01 实现改为程序化星图；E-02 指向完整回归与 REGRESSION.md（当时待写）。
- trace.html 统计改为 24/19/0；筛选数字同步；L3 选中时禁用状态筛选；Esc 关闭；只开一行。
- 修复 trace 的 GROUPS 缺 items、L3 detail 初始 hidden、ACCEPT 标签换行、REGRESSION 链接路径。
- 基线升 1.1：L1-15 增 intensity/festival 证据但保持“部分满足”；L2-01 升“已满足”；E-02 升“已满足”。
- 字体审计发现原 serif/sans 子集 756 字形，language/notes 大量缺字；启动字体重制。
- 明确：原精修 site 不修改，复制到 DNDL2.0/site 后增量改造。

---

## 1.0 — 2026-12-04（收敛起点）

- 读取原始设计文档、任务书、用户反馈、参考研究、现有原型与实现；建立 REQUIREMENTS_BASELINE.md 1.0：
  - L0 7 条、L1 18 条、L2 14 条、L3 10 条、E 4 条。
  - 来源缺口如实记录：工作区无 .git；未找到独立的 Codex/DSH 任务书；需求来源为原始设计文档、参考研究、原型实现与用户反馈。
- 复制 DNDL2-精修/site 为 DNDL2.0/site，保留原精修作为收敛前基线。
- 主页新增星图 canvas；四折屏风新增四种材质。
- 新增 intensity.html + intensity.css + intensity.js。
- 新增 festival.html + festival.css + festival.js。
- 新增 trace.html + trace.css + trace.js。
- 决定主原型为精修“夜之装帧”；旧 lab/exp 原型退役导航但不删除。
- 建立 DESIGN_TRACEABILITY.md 1.0。

---

## 需求变更记录

本轮**没有删除、弱化或重新解释任何 L0/L1/L2 需求**。
- L0：7 条全部保留，不可删除、不可降级。
- L1：18 条全部保留；L1-15、L1-17 标为部分满足并写明差距，未降级。
- L2：14 条全部保留；L2 多数为部分满足，未因“难以融合”删除任何一条。
- L3：10 条全部保留为已记录决议；部分方案被淘汰，但淘汰的是具体方案，不是需求。

逐条状态以 DESIGN_TRACEABILITY.md 与 site/trace.html 为准。

---

## 未解决 / 下一步

1. Functional 曝光的完整功能产品界面尚未完成；当前是 intensity.html 样张级证明。下一步：用同一语法做一个高密度工程工作台页面。
2. ak-ui 视差幅度未逐字对齐（当前 18/11，ak-ui 130/70）；已保留控制器结构，但“明显而自然”的强度仍需在真实触控/大屏上评估。
3. 真机读屏（NVDA/VoiceOver）未验证；键盘与 reduce-motion 已在 Chromium 验证。
4. Safari/Firefox 的 3D/滤镜/字体子集表现未逐项验证。
5. L2-01 宇宙感目前主要靠星图/轨道；是否足够，需要用户看图判断。
6. L2-05/06 二次元/同人目前靠 festival 与 media；是否达到“整体艺术指导”，需要用户确认。
7. 旧原型 exp/research 31 张断图未修；已决定不进入主链，研究结论保留。

以上不是“已完成”的注脚，是收敛候选的边界。
