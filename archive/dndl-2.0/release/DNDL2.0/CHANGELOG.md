# Changelog

## 2.0.0 — 2026-12-05

首个正式版本。DNDL 从单产品艺术指导升级为可迁移的通用产品设计语言。

### 新增

- **Information as Interface**：对象 → 属性 → 关系 → 动作 → 空间的主链。
- **LANGUAGE 页**（`site/language/`）：可操作的语言规格、token 三层、运动曲线、表达强度与采用指南。
- **四个可运行产品**：SIGNAL、BUGSHOT、FIELD LAB、DREAM，分别验证音乐浏览、工具、高密度实验台与个人企划页。
- **SYSTEM 对象实验室**（`site/system/`）：TRACK / SELECTION / RUN / WORK 四个真实对象，支持原位展开与返回。
- **运动层**：M3 Expressive Web 回退曲线（spatial 350/500/650ms，effects 150/200ms）；`DNDL.motion` 提供 enter / pop / scale / press / expand / stagger / swap / draw。
- **六种形状母题**：SPARK、PETAL、ORBIT、BUBBLE、BEAT、KANA；已在四个产品与规格页落地。
- **发布元数据**：`tokens.json`、`package.json`、`LANGUAGE.md`、`ADOPTION.md`、`CHANGELOG.md`。

### 变更

- 页面构图从“组件展示”转为“信息对象优先”；SYSTEM 首屏改为对象实验室。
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
