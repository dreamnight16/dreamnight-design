# Material Research Notes / R5

研究日期：2026-12-05。对象是 Google 官方 Material 文档、官方博客与 Material Studies，不是二手总结。每条结论按同一格式记录：Google 面对的问题 → 方法 → 实际实现证据 → 边界 → DNDL 的对应 → 继承 / 修改 / 避免 → 原型验证。

本地证据统一在 research/shots/ 与 research/official-pages.json、research/m3-expressive.json。网页为实际访问后截图，1440×960。

## 01 从“样式”到“有属性的数字对象”

- **Google 的问题**：产品线各自定义界面，设计靠零散样式和 A/B 测试；缺少共同本体。
- **方法**：Material Eras 把设计从“认识论 / 美学”转到“本体论”——设计有存在感。数字对象先有材质、光、层与行为，再有外观。
- **实现证据**：design.google/library/material-design-eras；截图 research/shots/eras.png。页面明确讨论数字对象的属性与行为，而不是贴图。
- **边界**：早期 Material 的纸、墨、阴影是那个年代对“数字材质”的解释，不是永恒视觉。直接复刻纸张和重阴影会把语言锁死。
- **DNDL 对应**：先定义角色和组件解剖，再做页面。ref / sys / comp 三层；深度只来自实色偏移、层序与相机，不来自纸。
- **继承 / 修改 / 避免**：继承“对象先于页面”；修改材质为平面厚板；避免纸、票根、装帧。
- **验证**：Signal / Shot / Lab / Dream 四个页面都由同一组件解剖搭建，但构图不同（见 CROSS-PRODUCT.md）。

## 02 表达性不是装饰许可

- **Google 的问题**：2022 年研究发现 Google 应用“so similar, so boring”；统一组件导致品牌与情绪消失。
- **方法**：M3 Expressive 做了 46 项研究、18,000+ 参与者、约 3 年；目标是“dial up the feeling”，同时保持可用性。
- **实现证据**：design.google/library/expressive-material-design-google-research；截图 research/shots/expressive.png、m3-expressive-blog.png。研究称表达性设计在多个年龄层更受欢迎，关键 UI 元素的识别最高快 4 倍。
- **边界**：这是“表达性 + 清楚层级”的研究结论，不是“加装饰更好”。把颜色、形状、动效堆满会破坏识别速度与可访问性。
- **DNDL 对应**：表达强度做成连续轴（字体对比、彩色面积、密度、形状幅度、材质复杂度、深度、运动幅度、程序化参与），不是三套主题。Functional / Expressive / Artistic 只是轴上的三个工作点。
- **继承 / 修改 / 避免**：继承“情绪是系统能力”；修改为按产品分配表达预算；避免随机装饰与无意义微互动。
- **验证**：Shot 与 Lab 是高密度功能页，仍保留 DNDL 字形、色带与硬偏移；Dream 是艺术页，但控件语法不变。

## 03 Token 的三层与“用途命名”

- **Google 的问题**：组件与品牌值互相污染；换品牌要改组件，换组件要重做品牌。
- **方法**：Material 3 token 分 reference / system / component。token 名描述用途，值可替换而名与角色不变。例：md.comp.fab.primary.container.color。
- **实现证据**：m3.material.io/foundations/design-tokens/overview；截图 research/shots/m3-tokens.png。material-web 的 tokens/_md-sys-color.scss、_md-sys-shape.scss、_md-sys-typescale.scss、_md-comp-filled-button.scss 展示了系统角色与组件状态 token 的层级。
- **边界**：token 数量会膨胀；组件 token 过细会让设计系统变成配置系统。没有治理的 token 只是命名的 CSS。
- **DNDL 对应**：site/css/dndl.css 用 @layer ref / sys / comp。产品只覆盖 sys 与少量 comp 值；组件只消费角色，不写死颜色。
- **继承 / 修改 / 避免**：继承三层与用途命名；修改为更小的角色集（content-1..5、primary、danger、focus）；避免为每个像素造 token。
- **验证**：四个产品通过 body[data-product] 覆盖同一组 sys 变量，没有复制组件 CSS。

## 04 形状家族与有意义的形变

- **Google 的问题**：圆角被当成单一数值；组件之间缺少形状语法。
- **方法**：M3 形状系统包含原始形状、角半径尺度和 shape morph；形变用于按钮组、加载指示器等状态转换。
- **实现证据**：m3.material.io/styles/shape/overview；截图 research/shots/m3-shape.png、m3-shape-morph.png。截图中 shape morph 用于标准按钮组与加载指示器。
- **边界**：截取时 Web 端 shape morph API 不可用（Android Compose 可用）；不能把“形变”当作纯视觉特效。
- **DNDL 对应**：形状按职责分：petal 44 14 44 14 用于入口/动作，arch 999 999 18 18 用于容器与孔径，cut 0 0 28 0 用于内容块，pill 用于筛选/状态，圆形用于播放。展开行高度从 0fr 到 1fr，是布局形变，不是贴图动画。
- **继承 / 修改 / 避免**：继承“形状表达状态”；修改为与内容结构绑定的四种形状；避免每个组件换一个圆角。
- **验证**：Dream 的拱形孔径、Signal 的奶油搁板、Shot 的硬角画框、Lab 的数据板使用不同形状，但边缘、阴影与字级语法一致。

## 05 运动物理系统，而不是一条缓动

- **Google 的问题**：统一 duration + easing 让所有交互同一节奏；表达性动作与功能性动作没有区分。
- **方法**：M3 motion physics 用弹簧（stiffness、damping、initial velocity）替代 easing + duration；提供 Expressive 与 Standard 两套方案。弹簧再分 spatial（位移、旋转、尺寸、圆角，可以过冲）与 effects（颜色、透明度，不允许过冲），各有 fast / default / slow 三档。
- **实现证据**：m3.material.io/styles/motion/overview/how-it-works 与 /specs（2026-12-05 实际渲染读取，research/m3-live.txt）。官方 token 例：md.sys.motion.spring.fast.spatial。Web 没有弹簧原语，官方给出曲线转换表：Expressive fast spatial 0.42,1.67,0.21,0.90 / 350ms；default spatial 0.38,1.21,0.22,1.00 / 500ms；slow spatial 0.39,1.29,0.35,0.98 / 650ms；fast effects 0.31,0.94,0.34,1.00 / 150ms；default effects 0.34,0.80,0.34,1.00 / 200ms；slow effects 0.34,0.88,0.34,1.00 / 300ms。Standard spatial 0.27,1.06,0.18,1.00，350/500/750ms。方案在 product 层切换，token 本身不带 expressive 名称。
- **边界**：弹簧参数要按尺度和交互重要性调，不是所有 hover 都回弹；effects 不允许过冲；Web 回退曲线在可中断手势里不等同真实弹簧。
- **DNDL 对应**：site/css/dndl.css 直接采用官方 Web 曲线，建立 --spring-expressive-fast-spatial、--spring-expressive-default-spatial、--spring-expressive-slow-spatial、--spring-expressive-fast-effects 与对应 duration；语义映射为 --motion-press（fast spatial）、--motion-fast（fast effects）、--motion-enter（default spatial）、--motion-spring（slow spatial）。按钮位移用 spatial，颜色用 effects；行展开与字形飞行用 default spatial；页面级镜头仍用 JS lerp（因为它是连续指针输入，不是一次性弹簧）。
- **继承 / 修改 / 避免**：继承“物理参数 + 场景 token”；修改为四类语义而不是每个组件自定；避免全局同一回弹曲线，避免把 effects 做出过冲。
- **验证**：tools/audit-r52.mjs 检查 Signal 字形飞行在 120ms 存在、560ms 后清理；四个产品仍 errs=[]；prefers-reduced-motion 下 motion 全部降到 1e-06s。

## 06 同一组件，不同产品架构

- **Google 的问题**：Material Studies 要证明“同一系统能服务不同品牌”，而不是所有产品长得一样。
- **方法**：Shrine / Rally / Crane / Reply 共用组件解剖，但分别重定义颜色、字级、形状、图像、动效和信息架构。
- **实现证据**：material.io/design/material-studies/shrine.html、rally.html、crane.html、reply.html；截图 shrine.png、rally.png、crane.png、reply.png。Shrine 用斜切与三层叠放；Rally 用深色数据图形；Crane 用高对比紫色与图像；Reply 用内容优先与响应式导航切换。
- **边界**：这些是 M2 案例，页面顶部已标 “Material 2 is no longer maintained”；不能把 2018 的具体视觉当成 2026 的答案。
- **DNDL 对应**：四个产品不共享页面模板，只共享角色、形状、字级、色板与空间规则。Signal 是搁板 + 播放器；Shot 是三栏工具；Lab 是 KPI + 曲线 + 长表；Dream 是海报 + 轨道 + 台账。
- **继承 / 修改 / 避免**：继承“同解剖、不同架构”；修改为四个真实任务，而不是四个营销页；避免把案例的表面风格搬过来。
- **验证**：entry 的矩阵与四个 app 的截图；每个 app 的移动端仍成立（390 / 390，无横向溢出）。

## 07 动态色、HCT 与对比度等级

- **Google 的问题**：品牌色、用户壁纸、内容图和可访问性互相冲突；手工为每个产品配一套色会失控。
- **方法**：Material 用单一 source color 生成五个 key colors 与 tonal palettes（0–100 tone），再把 tone 分配给语义 color roles。HCT 用 hue / chroma / tone 三维描述颜色，tone 决定对比度；color roles 支持 standard / medium / high 三档对比（medium 至少 3:1，high 7:1）。
- **实现证据**：m3.material.io/styles/color/system/how-the-system-works（research/m3-live.txt）：single source → five key colors → tonal palettes → roles → elements；tone 50/98 得到 3:1，tone 30/98 得到 7:1。Material Color Utilities 的 HCT、tonal palette、dynamic scheme、contrast 与 harmonize 是这套流程的代码实现。
- **边界**：动态色不是“随机换色”。它要求一整套生成器、对比度校验和角色映射；直接把产品刷成一个色相会毁掉内容色与状态色。M3 的默认紫也不是 DNDL 的品牌。
- **DNDL 对应**：R5 不实现动态色生成器。产品主题是一组手工定义、经过对比度检查的 system roles；内容色（Signal 曲目色、Lab 指标色、Dream 作品色）由对象拥有，不进入全局主题。SYSTEM 页的色板允许改 --sys-primary，但不自动重算全部 tone。
- **继承 / 修改 / 避免**：继承“角色 + tone + 对比度门槛”；修改为小规模手工角色集；避免把 HCT 当装饰算法，避免用同一色相覆盖所有产品。
- **验证**：四个产品主题共享同一组角色名但取值不同；正文与背景对比度在 R4/R5 探针中均 ≥ 4.5:1（lime/acid 只用于填充与下划线，不作正文）。这是当前证据边界，不是完整 WCAG 审计。

## 不采纳的部分

- Google 的默认字体、圆角胶囊、浅紫 dynamic color 外观：这是 Google 的品牌结果，不是方法。
- M2 的纸/墨/重阴影：会与 DNDL 的平面材质冲突。
- 把所有产品都做成 Material 组件库 demo：会重新落入“模板承载内容”。
- 为表达性而牺牲表格密度、键盘操作或对比度：与 DNDL 的功能底线冲突。

## 证据缺口

- M3 Expressive 的 Web shape morph 在采集时不可用，因此 R5 只做布局形变与形状切换，不声称实现官方 shape morph。
- 没有做 Google 组件源码的逐行复现；R5 是方法层面的独立实现。
- Material Studies 是 M2 案例，引用时只用于“同解剖、不同架构”的结论。