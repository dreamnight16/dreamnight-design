# 交互回归检查 / DNDL 2.0

报告时间：2026-12-04 21:24（Asia/Shanghai）· 报告文件：DNDL2.0/regression/report.json
结论：**22 / 22 PASS**。这是 Chromium/Edge 桌面与移动模拟的回归结果，不等于真机读屏或跨浏览器认证。

---

## 1. 环境

| 项 | 值 |
|---|---|
| 浏览器 | Microsoft Edge headless，CDP 9222 |
| 桌面视口 | 1440 × 900，DPR 1 |
| 移动视口 | 390 × 844，DPR 1，mobile=true |
| 页面服务 | 本地静态服务器 http://127.0.0.1:4187，站点根 DNDL2.0/site |
| 减少动态 | CDP Emulation.setEmulatedMedia prefers-reduced-motion: reduce |
| 字体 | DN Serif / DN Sans / DN Narrow / DN Mono，本地 woff2 |
| 测试脚本 | DNDL2.0/tools/regression.mjs |
| 截图目录 | DNDL2.0/regression |

---

## 2. 结果总表

| ID | 检查 | 结果 | 关键读数 |
|---|---|:--:|---|
| R01 | 九页加载 / 字体 / 无断裂素材 / 无横向溢出 | PASS | 9 页 fonts=loaded、serif/sans=true、broken=0、scrollW=1440；资源 host 仅 127.0.0.1:4187 |
| R02 | 指针视差仍在运动 | PASS | 11/11 层变化且非零；单层极值约 29.4–55.6 px |
| R03 | 原位展开 / 原位返回 | PASS | anchorDelta=0；face 380×560；versoW=429.87；Esc 后 open=0；focus=face |
| R04 | 四折材质差异 / 展开返回 | PASS | 4 种背景各 1；atlas open=1、verso=430；Esc 后 open=0、focus=face |
| R05 | 三档曝光 / 同一对象 / 打开返回 | PASS | tabs=3；三档 dataset/bg/font/face 均变化；face 380×540；open verso=400；Esc 后 focus=spec-face |
| R06 | 节目单手风琴 / Esc 返回 | PASS | 4 行；初始 open=1；点第二行 expanded=[false,true,false,false]；Esc 后 open=0、focus=prog-row |
| R07 | 证据账本 / 筛选 / 展开 | PASS | 43 行、L3=10、stats=53/24/19/0、broken=0；L0 过滤 7 行；docket paper h=676.5 |
| R08 | 移动端无横向溢出 | PASS | 九页 scrollW=390 |
| R09 | 移动端原位展开 / 返回 | PASS | mobile open=1、scrollW=390 |
| R10 | 减少动态下仍可打开 / 返回 | PASS | reduced=true、open=1；关闭后 0 |
| R11 | 无外部素材 / 低素材依赖 | PASS | 全本地；localAssetBytes=4,941,732；files=45 |
| R12 | 页面身份文本 / 无占位残留 | PASS | 7 页关键文本存在；placeholder=false |
| R13 | 字体体系实际加载 | PASS | 四套字体 fontLoad=[1,1,1,1]；index 144px/900、festival 164px/900、intensity 64px/900、trace 158.4px/500 |

R01 按 9 个页面 + 1 个“全部本地加载”检查计 10 项；其余 12 项，共 22 项。

---

## 3. 交互细节

### 3.1 原位展开 / 返回（R03）

- 点击 #book 的 .face：布局锚点 x=70、y=105 不变；face 380×560；verso 430×560（实测 429.87）。
- 展开后相邻物件退让、模糊、降饱和，但不离场；底部 object 切换带保留。
- Esc：open=0；焦点回到 .face；没有留下不可见的 verso 焦点陷阱。
- 透视投影会让闭合影面的 AABB 随视角变化（408.52×581.61），因此回归测的是布局锚点与元素尺寸，不是投影 AABB。这是上一轮 R03 失败后修正的判据。

### 3.2 四折材质（R04）

- 纸折：暖米色、纤维纹理、深墨文字、可读。
- 硫酸纸：淡绿半透明、竖纹、前后关系；正文不放在硫酸纸上。
- 磷光：近黑、薄荷扫描线、发光标题；只用于实时/仪器信息。
- 箔：深底、1 px 虹彩内边、右下光谱斜光；只用于限量版/材质样本。
- 四折展开为纸封面 + 骨白内页；Esc 返回，焦点回到折面。

### 3.3 三档曝光（R05）

- Functional：浅灰工程纸、墨黑字、密表格、装饰近零；face 仍 380×540。
- Expressive：深墨、骨白、朱砂、纸面内页；DNDL 默认曝光。
- Artistic：近黑、光谱标题、薄荷/紫、发光材质；信息仍可读、可展开、可返回。
- 三档共享同一对象模型、展开路径与返回路径；变化的是密度、对比、装饰、字号与色板。测试读取的是 body dataset、背景色、标题字族、face 尺寸与展开宽度，不是“看起来差不多”。

### 3.4 节目单（R06）

- 4 行节目，初始第一行 is-open；其余 .prog-detail inert。
- 点击第二行：只开一行；aria-expanded 正确；高度 97.09 px；纸面总高保持稳定。
- Esc：关闭并聚焦触发行的 .prog-row；hash 深链可打开对应行。

### 3.5 证据账本（R07）

- 43 个可追踪条目（L0 7 / L1 18 / L2 14 / E 4）+ 10 个 L3 决议，共 53 条。
- 统计 53 / 24 已满足 / 19 部分满足 / 0 待验证；R07 读取页面实际数字。
- 过滤 L0 显示 7 行；L3 显示 10 行；选中 L3 时状态筛选禁用。
- 展开 docket 为纸面详情，含 SOURCE / REQUIREMENT / IMPLEMENTATION / EVIDENCE / RISK / ACCEPT；只开一行；Esc 关闭。

### 3.6 移动端（R08 / R09）

- 九页 scrollW=390，无横向溢出。
- 主页移动端展开：open=1，scrollW=390；展开为纵向推入，不保留桌面 3D 透视。
- 移动端高度：index 2634、atlas 2227、media 1455、language 10853、notes 14641、references 8528、intensity 1239、festival 1098、trace 7066。
- 已知：长页（language/notes）依赖浏览器滚动；未做虚拟化，内容量增长时需要重新评估首屏与滚动性能。

### 3.7 减少动态（R10）

- 模拟 prefers-reduced-motion: reduce；关闭视差与连续动画。
- 仍可打开（open=1）与关闭（open=0）；展开改为较短的位置/透明度变化，不丢失对象身份。
- 未验证：系统级“减少动态”在 Windows 上的真实用户设置、VoiceOver/NVDA 的焦点朗读顺序。

---

## 4. 资产与字体

- 全站资源 host 只有 127.0.0.1:4187；无外部图片、字体、音频请求。
- site/assets 4,941,732 B / 45 files；低于 12 MB 阈值。
- 字体：
  - DN Serif = Noto Serif SC 子集，438,688 B，覆盖 1182 个站点字符。
  - DN Sans = Noto Sans SC 子集，333,916 B，同一字符集。
  - DN Narrow = Oswald 派生，用于数字/编号。
  - DN Mono = IBM Plex Mono 派生，用于读数/元数据。
- 子集外字符回退到系统 Noto/微软雅黑；量产前需扩展子集或提供完整字体包。
- 旧原型 exp/research 仍有 31 张外链断图；不在 DNDL2.0 九页回归范围内，也不进入主链。

---

## 5. 截图证据

| 文件 | 内容 |
|---|---|
| regression/index-parallax.png | 指针移到右极值后的主页，用于视差检查 |
| regression/index-open.png | 主页折面书原位展开双页 |
| regression/atlas-paper-open.png | 四折屏风纸折展开 |
| regression/intensity-open.png | Expressive 曝光样本展开 verso 400 px |
| regression/festival-open.png | 节目单第二行展开 |
| regression/trace-open.png | 证据账本 docket 展开 |
| regression/mobile-index-open.png | 390×844 主页纵向展开 |
| regression/page-report.json | 九页加载/字体/断图/资源 host |
| regression/mobile-report.json | 九页移动端 scrollW/高度 |
| regression/assets.json | 本地素材统计 |

---

## 6. 本轮修过的失败

- R02 原判据读 computed transform，但实际视差写在 CSS 变量与 translate；改为读 --par-x/--par-y/--dx/--dy，11/11 层通过。
- R03 原判据比较透视投影 AABB，闭合/展开的投影不同导致误报 24.78 px；改为布局锚点 + 元素尺寸，anchorDelta=0。
- R05 原脚本在 tab 循环里用未定义的 id；改为读取 .ix-switch 的 dataset，三档通过。
- R07 原脚本把 L3 决议计入行数、把 .tr-docket 当展开容器；改为 .tr-row:not([hidden]) 与 .tr-detail，43 行/10 L3 正确。
- R12 原 placeholder 正则误伤“对象先占据位置”里的“占位”；改为整词/短语匹配。
- R13 原 document.fonts.check 在字体尚未 load 时返回 false；改为先 load 四套字体再 check。

---

## 7. 残余风险（未通过 ≠ 已修）

1. **真机读屏未验**：NVDA/VoiceOver 的朗读顺序、展开后焦点、inert 兼容性尚未测试。
2. **跨浏览器未验**：Safari/Firefox 的 3D transform、backdrop-filter、mask-image、font subset 表现未逐项测试。
3. **真实触摸未验**：移动端仅 CDP 模拟；没有在 iOS/Android 真机测试手势、地址栏高度、滚动回弹。
4. **首屏字体闪烁未测**：font-display: swap，慢网下可能出现 fallback 闪现；未做 CLS 测量。
5. **长内容未压测**：language/notes/references 页高 8k–14k px；内容再增长时需要虚拟化或分页。
6. **低端设备性能未测**：星图 canvas、backdrop-filter、blur、3D 在低端 GPU 上的帧率未测。
7. **Functional 仍为样张**：intensity.html 证明三档语法，但没有完整功能产品界面；L1-15 保持“部分满足”。

---

## 8. 复现

前置：
1. 本地静态服务器 root=F:/项目/设计规范，端口 4187。
2. Edge headless 开 CDP 9222。
3. 依赖 DNDL2-精修/tools/cdp.mjs。

命令：

    node "F:/项目/设计规范/DNDL2.0/tools/regression.mjs"

输出：
- 控制台 PASS/FAIL 行；
- DNDL2.0/regression/report.json；
- DNDL2.0/regression/*.png。

---

## 9. 结论

- 22/22 通过的是**当前九页、当前 Chromium/Edge 桌面与移动模拟**。
- 这不证明“设计已经完美”，只证明：原位展开/返回、四折材质、三档曝光、节目单、证据账本、移动端、减少动态、本地素材、字体加载这些可运行验收项，在当前制品上有证据。
- 未满足项写在追踪矩阵与本文第 7 节；不拿“回归通过”替代设计判断。
