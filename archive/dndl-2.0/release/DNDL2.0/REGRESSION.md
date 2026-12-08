# Regression / R5

状态：候选，未发布。R5 不覆盖 R4、R3、DNDL 1.0。

自动化记录：F:/项目/设计规范/DNDL2-R5/audit/final-r52.json（R5.2 全量）；F:/项目/设计规范/DNDL2-R5/audit/motif-r5.json（R5.3 母题）；F:/项目/设计规范/DNDL2-R5/audit/final-r5.json（首轮）。
截图：F:/项目/设计规范/DNDL2-R5/shots/。

## 1. 运行环境

- Microsoft Edge 158 headless，CDP 9222；静态服务器 http://127.0.0.1:4187/。
- 视口：1440×900 与 390×844。
- 字体：Dela Gothic One、M PLUS Rounded 1c 400/700/800/900、Zen Maru 700/900、Noto Sans SC/JP 子集、Plex Mono。
- 数据：全部原创或固定种子的合成数据；Lab 页面明确标注 DEMO DATA；音频是 WebAudio 实时合成，无采样。

## 2. 四个产品 + SYSTEM + 入口

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| Signal 行数 | 8 | audit final-r52 |
| Signal 原位展开 | 1 行；其余行 opacity 0.367 | audit |
| Signal 邻项退让 | has-open=true；其余行 0.367 | audit |
| Signal 共享元素 | 飞行元素在 120ms 内存在；560ms 后清理 | audit |
| Signal 播放 | PLAYING；再点暂停 | audit |
| Signal 节目单 | 4 场；打开 1 行，aria-expanded=true | 手动 + 截图 |
| Shot 工具数 | 8 | audit |
| Shot 标注撤销 | SVG 子元素 6 → 4 | audit（合成 PointerEvent） |
| Shot 导出 | PNG 生成，尺寸 1440×900 / 2× | 手动 |
| Lab 行数 | 18 | audit |
| Lab 行内条件 | 1 行打开 | audit |
| Dream 作品 | 5 | audit |
| Dream 行内记录 | 1 行打开 | audit |
| System 段落 | 8 段（含 MOTIF）；信息对象 4；10 形状；8 角色；4 token 层 | audit |
| System 母题 | 6 张卡；SPARK/PETAL/ORBIT/BUBBLE/BEAT/KANA 全部存在 | audit/motif-r5 |
| Signal 母题 | 播放行星标 1 个；deck 节点 opacity 1；进度条拍格底纹 | audit/motif-r5 |
| Shot 母题 | 当前工具星标 8px；工具圆角 20/20/20/5；历史 24/24/24/6 | audit/motif-r5 |
| Lab 母题 | KPI 花瓣切角；running 状态星形 | audit/motif-r5 |
| Dream 母题 | 打开行序号星标 9px | audit/motif-r5 |
| System 颜色 | 点击 LILAC，系统主色变为 #C4B2FF | audit |
| System 空间 | 指针后 sx=13.20px / sy=-4.40px | audit |
| 入口 | 4 张产品图 naturalWidth 1440；12 链接；SYSTEM 链接存在 | audit |
| 移动端 | Signal / Shot / Lab / Dream / System 全部 390 / 390；errs=[] | audit |

所有页面最终检查 errs=[]，documentElement.scrollWidth === innerWidth。

## 3. 既有需求回归

状态说明：✅ 满足；◐ 部分满足；✗ 本轮未实现；— 不在本轮范围。

| 需求 | 状态 | 证据 / 边界 |
| --- | --- | --- |
| 信息、交互、设计一体 | ✅ | 四个产品的信息结构、控件与视觉共用同一套角色；SYSTEM 第一屏直接以信息对象为实验对象 |
| 信息对象 / 信息关系 / 信息行为 | ✅ | TRACK、SELECTION、RUN、WORK 四个对象可切换；每个对象有属性、关系、动作、空间与设计问题 |
| 内容本身即界面 | ◐ | Signal 色带、Shot 选区、Lab 指标、Dream 轨道已承担构图与交互；仍未做到所有界面都能不依赖容器 |
| 连续身份 | ◐ | Signal 行→详情→返回、字形飞行已实测；其他产品的对象连续身份未系统验证 |
| 内容优先 | ✅ | Signal 曲目、Shot 画布、Lab 指标/记录、Dream 作品都是页面主体 |
| 品牌统一、产品独立 | ✅ | 共享 token/字体/边/色角色；不共享网格与首屏构图 |
| Typography as Interface | ✅ | Dela 巨字、Rounded 控件、Maru 日文、Mono 数据均承担层级 |
| 现代数字主义亚文化 | ◐ | 数字原生构图、日本网络文化内容、同人节目单与 circle；亚文化符号仍克制 |
| 萌二整体气质 | ✅ | 无吉祥物；六个形状角色进入状态/内容/播放/提示/节奏/语音，配合暖奶油、樱粉/薄荷/淡紫、圆体日文、软几何与按压 |
| 幻想性、情感温度 | ◐ | Dream 最强；Signal 的节目单与曲目文化提供现场感；Lab/Shot 保持工具精度 |
| 宇宙与计算美学 | ◐ | Lab 曲线、Dream 轨道、Signal 波形、程序化封面；未做生成艺术背景 |
| 精密工业细节 | ✅ | Shot 工具轨/检查器、Lab 密集表格、1.5px 边与 mono 元数据 |
| 低素材依赖 | ✅ | 无角色立绘、无 3D 资产、无外部图片；入口只用自家产品截图 |
| 多层视差 | ✅ | Signal 4 / Shot 5 / Lab 5 / Dream 4 个相机层；指针实测 cam-x 7.78–7.80px |
| 真实透视 | ◐ | 2.5D：透视容器 + 小角度旋转 + 层位移；不是完整 3D 场景 |
| 独立信息对象 | ✅ | 曲目、标注、run、作品都有稳定身份与行内详情 |
| 对象相对运动 | ✅ | 同一相机变量按层系数产生不同位移；首层位移 3.14 / 1.41 / 1.57 / 3.93px |
| 连续镜头运动 | ◐ | 每页内部连续；跨页面没有一颗连续镜头 |
| 原位展开 / 原路返回 | ✅ | Signal、Lab、Dream 三个列表页实测；Program 也支持 |
| 相邻对象主动退让 | ◐ | Signal 列表与节目单已实现；Lab/Dream 未强制退让 |
| 共享元素转场 | ◐ | Signal 字形从行飞向播放器并返回；其他产品没有共享元素 |
| 局部材质反馈 | ✅ | 按压位移、硬阴影变化、行 hover、播放状态、相机层 |
| 动画中断与反向 | ◐ | 展开/关闭可反向；相机插值可被新指针打断；没有系统化测试 |
| 可复用 | ✅ | core CSS/JS + 四产品 + SYSTEM；API 尚未冻结 |
| 尽量框架无关 | ✅ | 原生 HTML/CSS/JS，无框架依赖 |
| 适配不同产品 | ✅ | 四种任务、四种构图；SYSTEM 单独作为规格页 |
| 响应式 | ✅ | 1440 与 390；Lab 表格横向滚动是设计选择 |
| 键盘操作 | ◐ | Enter/Escape 已测；完整 Tab 顺序、焦点陷阱、快捷键全景未测 |
| 无障碍降级 | ◐ | prefers-reduced-motion 关闭相机与动画；skip link/读屏语义未系统验证 |
| 合理性能 | — | 未测长页、低端 GPU、字体加载对 LCP 的影响；Dela 2.4MB 未子集 |
| 真实字体加载 | ◐ | 字体真实加载并等待 fonts.ready；Dela 未子集，移动首屏成本偏高 |
| 许可 | ✅ | 字体 OFL；代码自写；参考截图只用于研究档案，不进入产品界面 |

## 4. 未满足项（不得视为已删除）

1. 跨页面连续镜头没有统一；页面内部有相机，页面之间仍是独立加载。
2. 真实 3D 透视没有做；当前是 2.5D 层位移 + 透视容器，不是场景。
3. 共享元素只在 Signal 内有字形飞行；Lab/Dream/Shot 没有共享元素转场。
4. 邻项退让只覆盖 Signal 列表与节目单；Lab/Dream 未强制。
5. Safari / Firefox 未测试；只在 Edge Chromium 验证。
6. 读屏 / 真机触摸 / 低端 GPU / 长页性能未测试。
7. Dela 字体子集化未做，2.4MB；可能影响首屏。
8. 组件库未发布；四产品是验证，不是最终 API。
9. Signal 移动端固定播放器会覆盖展开内容的下半部分，需要滚动阅读。
10. Lab 移动端表格保留 5 列并横向滚动；信息完整，但不是卡片化重排。

## 5. 视觉复核结论

- Signal：奶油搁板 + 色带 + 巨大 Dela + 固定底部 deck；新增同人节目单与 circle 元数据，亚文化内容进入结构而不是贴纸。
- Shot：粉色工作台围绕奶油画框，真实工具密度；日文句只在标题行，帮助定调，不抢工具。
- Lab：粉色侧栏 + 马卡龙指标卡 + 奶油数据板；日文“まだ、途中の結果を。”在标题侧，数据仍是主体。
- Dream：拱形轨道 + 作品台账 + 海报首屏；无角色立绘，柔软来自整页比例/颜色/形状。
- System：第一屏是四个真实信息对象实验室（TRACK / SELECTION / RUN / WORK），原位展开与读回；下面是活控件样板 + 基础规格 + MOTIF 六角色 + token 三层。它不是组件库发布页，而是语言规格。
- 入口：ONE LANGUAGE. FOUR PRODUCTS. 与四产品卡片；明确 NOT PUBLISHED。

## 6. 仍需用户判断

- 萌二强度是否足够：由六个形状角色进入状态、内容、播放、提示、节奏与语音，配合暖色、圆体日文与软几何；不靠小生物。
- 亚文化强度是否足够：同人节目单、circle、曲目文化已进入结构；是否还要更明确的网络亚文化符号。
- 是否接受 R5 作为正式 2.0 的语言基础；接受后才进入组件库与全站重构。


## 7. R5.4 信息对象实验室实测

工具：`tools/capture-info.mjs`；结果：`audit/info-r5.json`。

| 检查 | 结果 |
| --- | --- |
| 1440 首屏 | h1 INFORMATION；对象列表 4；stage 392px；读回 5 行；`sw=iw=1440`；`errs=[]` |
| 对象切换 | TRACK → SELECTION / RUN / WORK；`#objState` 随对象更新 |
| 原位展开 | SELECTION 打开后 `open=true`，详情高度展开；Esc 后 `open=false`，焦点回到 stage |
| 移动端 | 390/390；对象列表为横向 4 项 rail（client 362 / scroll 812）；stage 362px；h1 362/362；无横向溢出；`errs=[]` |
| 对象真实内容 | 曲目 118 BPM / 3:42 / circle 灯屋 / 节目 19:20；选区 1440×900 / 3 marks；run loss .184 / acc 92.4%；作品 SIGNAL / music / web / 2026 |
| 键盘 | `#objStage` 有 tabindex=0；Enter 打开，Escape 关闭并把焦点还给 stage | audit/info-r5.json |
| 对象切换 | WORK 切换后 index=3、title=WORK；stage 点击后 open=true | audit/info-r5.json |

边界：

- 这是规格页的对象实验室，不是通用对象引擎；没有 registry、关系查询、编辑历史或跨页 transition。
- “原位展开”只在舞台内验证；Shot 的画布对象、Lab 的 run 行、Dream 的轨道是各自实现的。
- 未验证读屏、Safari、Firefox、真实触摸与低端 GPU。

结论：信息对象已经成为可运行的第一屏，但还没有成为统一工程抽象。不得把规格页演示当作组件库完成。

## 8. R5.5 运动与色彩研究落地

官方证据：research/m3-live.txt（2026-12-05 以 Edge 渲染 m3.material.io 后读取正文）。M3 Expressive 的弹簧在 Web 端以曲线回退；官方给出 Expressive / Standard 的 spatial 与 effects 曲线及 duration。DNDL 不把这当成视觉风格，而是直接替换旧的单一缓动：

| Token | 采用值 | 用途 |
| --- | --- | --- |
| expressive fast spatial | 0.42,1.67,0.21,0.90 / 350ms | 按钮、开关、短距离按压 |
| expressive default spatial | 0.38,1.21,0.22,1.00 / 500ms | 行展开、字形飞行、默认进入 |
| expressive slow spatial | 0.39,1.29,0.35,0.98 / 650ms | 页面级或大对象（保留给后续） |
| expressive fast effects | 0.31,0.94,0.34,1.00 / 150ms | 颜色、透明度、背景反馈 |
| expressive default effects | 0.34,0.80,0.34,1.00 / 200ms | 交叉淡入、图标状态 |
| standard fast spatial | 0.27,1.06,0.18,1.00 / 350ms | 高频工具操作的低回弹备选 |

实测：`--motion-press` computed = `350ms cubic-bezier(.42,1.67,.21,.90)`；`--motion-enter` = `500ms cubic-bezier(.38,1.21,.22,1.00)`；Signal 字形飞行 120ms 存在、560ms 清理；`audit-r52` 四个产品仍 `errs=[]`，移动端 390/390。

色彩研究：HCT / single source → five key colors → tonal palettes → roles；roles 支持 standard / medium / high 对比（3:1 与 7:1）。R5 没有实现动态色生成器，也没有声称完整 WCAG 审计；只保留手工角色 + 对比度检查。这是本轮明确的技术边界。

## 9. R5.6 细化调整（2026-12-05）

- SYSTEM 移动端标题：`INFORMATION` 在 390 视口使用 `clamp(34px,10.15vw,44px)`，实测 `h1` 宽 362、`scrollWidth` 362；修复前为 362 / 420，末尾被 `.sys-head{overflow:hidden}` 裁掉。
- SYSTEM 移动端顶栏：隐藏二级 crumb（R5 / INFORMATION FIRST）并 nowrap；顶栏高度 54px，页面仍 390/390。
- SYSTEM 信息对象读回：`dt` 8px、`dd` 11.5px、问题 11px；桌面对象 stage 392px，读回 5 行不溢出。
- SYSTEM 移动端对象选择：从 4 行纵向堆叠改为横向 4 项 rail（`scrollWidth 812 / clientWidth 362`），stage 紧跟其后；对象不再被 4 个列表块推到首屏之外。
- LAB 侧栏绘制裁切：sticky + 相机 transform 让左侧约 44px 背景/文字被页面底色覆盖；给 `.lab-side` 加 `z-index:5` 建立绘制顺序后，WORKSPACE / field-07 完整显示。修复证据：`shots/r5-lab-final.png`（修复前 `shots/r5-lab-side-crop.png`）。
- 复跑 `node tools/capture-info.mjs`：桌面 `h1w=872/h1sw=872`，移动端 `h1w=362/h1sw=362`，rail `362/812`，对象 4，stage 362，errs=[]。结果写入 `audit/info-r5.json`。
- 复跑 `node tools/capture-lab-final.mjs`：18 行、errs=[]、移动端 390/390；入口产品图同步更新。

边界不变：这些是表现与绘制修复，没有新增跨页相机、真实 3D 或共享元素。


## 10. 2.0.0 发布回归（2026-12-05）

| 项 | 结果 |
| --- | --- |
| 版本标记 | 入口 / LANGUAGE / SYSTEM / 四个产品全部 `2.0.0`；页脚 `RELEASED 2.0.0` |
| 入口 | 1440 与 390 无水平溢出；4 张产品图为真实 1440×900；19 个链接；docs 全部 200 |
| 语言页 | 7 个章节；5 步对象链；4 条 token 记录；4 条运动曲线；6 个支撑控件；3 档表达强度；深浅主题正确 |
| SIGNAL | 8 行；原位展开/合拢 0 → 128 → 297 → 23px；播放状态与封面呼吸动画 |
| BUGSHOT | 8 工具；撤销 6 → 4；导出与移动端无裁切 |
| FIELD LAB | 18 行；行内展开 72 → 139px；侧栏绘制修复 |
| DREAM | 5 作品；行内展开；首屏文字不再被拱形图层裁切 |
| SYSTEM | 4 对象；8 节规格；10 形状；8 颜色角色；4 token 层；空间 13.20 / -4.40 |
| 移动端 | 5 个界面 + 语言页 + 入口均 390/390；errs=[] |
| 未测 | Safari / Firefox / 真机读屏 / 触摸 / 低端 GPU / 长页性能 |
