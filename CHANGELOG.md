# Changelog

## Unreleased

### 变更

- `tokens.json` 成为 CSS 自定义属性的唯一来源：新增 `css` 映射，`css/dndl.css` 的 token 块由 `scripts/build-tokens.mjs` 生成；`npm run build` 写回，`npm run check` 校验。无运行时依赖。
- token 与文档对齐到实际渲染值：默认系统配色、五级内容色、space 步长、表达轴预设、组件圆角与偏移影；`data-theme` 从未实现，文档与示例已移除该属性。
- token 三层文档改为实际结构：reference / system 由 `tokens.json` 生成，组件保留局部决策变量，没有全局 `--comp-*` 层。

### 新增

- `examples/token-gallery.html`：运行时读取 `tokens.json`，展示参考色、系统角色、四个产品配色与表达预设；控件使用 DNDL 类名，并计算正文对比度。
- Qt 与移动端 token 导出：`scripts/export-platform-tokens.mjs` 生成 `dist/qt/dndl_tokens.h`、`dist/mobile/dndl-tokens.css`、`dist/mobile/dndl-tokens.json`；`npm run build` 写入，`npm run check` 检测漂移。Qt 导出为 C++17 头文件，移动端保留同一套选择器；不引入运行时依赖。
- `examples/qt-tokens.cpp`：不依赖 Qt 的头文件编译示例；验证 token 表、产品覆盖和表达覆盖可用。
- `examples/mobile-tokens.html`：只加载 `dist/mobile/dndl-tokens.css`，切换产品配色并回读计算后的自定义属性；浏览器可直接验证该 token 层可解析。

## 2.0.0 — 2026-12-05

首个正式版本。DNDL 从单产品艺术指导升级为可迁移的通用产品设计语言。

### 新增

- **Information as Interface**：对象 → 属性 → 关系 → 动作 → 空间的主链。
- **LANGUAGE 页**（`language/`）：可操作的语言规格、token 三层、运动曲线、表达强度与采用指南。
- **四个产品的验证记录**：SIGNAL、BUGSHOT、FIELD LAB、DREAM，分别覆盖音乐浏览、工具、高密度实验台与个人企划页；本仓库只发布语言、规格页与对象实验室。
- **SYSTEM 对象实验室**（`system/`）：TRACK / SELECTION / RUN / WORK 四个真实对象，支持原位展开与返回。
- **运动层**：M3 Expressive Web 回退曲线（spatial 350/500/650ms，effects 150/200ms）；`DNDL.motion` 提供 enter / pop / scale / press / expand / stagger / swap / draw。
- **六种形状母题**：SPARK、PETAL、ORBIT、BUBBLE、BEAT、KANA；已在四个产品与规格页落地。
- **发布元数据**：`tokens.json`、`package.json`、`LANGUAGE.md`、`ADOPTION.md`、`CHANGELOG.md`。

### 变更

- 页面构图从“组件展示”转为“信息对象优先”；对象实验室成为规格的一部分。
- 控件从纸面 neo-brutalism 转为实色板、硬偏移、圆润日文与酸色状态。
- 空间从背景动画转为每页 2.5D 相机 + 对象层序。
- 萌二与亚文化从“整页温度”改为可复用形状角色与真实内容结构，不依赖角色立绘或吉祥物。

### 修复

- 修复 SYSTEM 首屏标题溢出与移动端宽度。
- 修复 LAB 侧栏 sticky 绘制裁切。
- 修复 BUGSHOT 撤销栈、移动端导出裁切。
- 修复 DREAM 复数选择器 `.forEach` 崩溃。
- 修复 SIGNAL 播放状态、展开高度与封面飞行。

### 已知边界

- 跨页连续 3D 相机未实现；当前是每页 2.5D。
- 共享元素飞行与邻项退让只在 SIGNAL 完整接线。
- Safari / Firefox / 真机读屏 / 触摸 / 低端 GPU 未完成实测。
- Dela Gothic One 未子集化。
- 组件 API 尚未冻结。


### 发布前修复

- 修复 DREAM 首屏文字被相邻拱形图层裁切：给 `.drm-aperture` 独立合成层（`will-change:transform; transform:translateZ(0)`），并收窄主标题到容器内。
- 移除自动跨文档 View Transition（`@view-transition{navigation:auto}`），避免导航时旧快照层叠压内容；应用内转场仍由 JS 负责。
- 所有产品页把 `R5` 版本标记更新为 `2.0.0`，页脚改为 `RELEASED 2.0.0`。

## 1.1.0 · 2026-10-08

- `.dn-interactive` 悬停反馈升级：上浮改用回弹曲线 `--dn-ease-snap`，时长取 `--dn-duration-expand`。类名与用法不变。
- 新增 `.dn-rise`：卡片与磁贴页面加载时的交错升入（`--dn-enter-index` × `--dn-stagger`），只播放一次。
- `.dn-enter` 与 `.dn-rise` 使用 `backwards` 填充：动画结束后不再锁定元素 transform，可与悬停位移叠加。
- `DESIGN.md` §8 增补「卡片与磁贴反馈」规范；示例标本色板加入交错升入演示，实现版本同步为 1.1.0。
- 兼容性：类名、Token 与语义不变；悬停时长与曲线属视觉调整，已有项目无需即时升级。

## 1.0.0 · 2026-10-08

- 建立 DNDL v1.0 独立品牌基准，完整保留既定十一章原则。
- 区分品牌原始色与可读性语义色；原始色板不变。
- 提供无框架 Tokens 与可选材质、动效工具，包含减少动态效果、关闭透明与强制颜色回退。
- 提供响应式静态标本与从来源展开 / 返回的详情示例。
- 增加 Agent 约束、零依赖基础检查与本机浏览器交互检查。
- 以 MIT 许可证开源，公开托管于 GitHub；未发布 npm 包或版本标签。
