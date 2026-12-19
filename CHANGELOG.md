# Changelog

## 4.0.0-alpha.1 · 2026-12-19

首个 DNDL 4.0 版本。DNDL 2.0 与 3.0 归档到 `archive/dndl-3.0/`，不再作为执行依据。

### 设计语言

- 以《明日方舟：终末地》工业视觉语言为唯一主干重建：纸面 `#f4f4f2`、墨面 `#191919`、命令栏 `#161616`、信号色 `#fffa00`（只作填充）、三色条（品红/黄/薄荷）。
- 字体改为 Saira（宽体不变）+ Noto Sans SC + IBM Plex Mono，移除 Oswald 与宋体角色。
- 默认直角；切角（7/8px）只用于可点击按钮与分段控件；面板、输入框保持直角。
- 阴影改为 `none`；移除亚克力、模糊投影与旧版半调装饰；斜线纹与等高线只作低对比背景。
- 动效改为短促机械曲线（100/200/280/320/360ms），支持 `prefers-reduced-motion`。

### 固定层

- 重写 `tokens.css`：新增 Saira 宽度轴、展示字号、命令栏、三色常量、代码语法色；surface 与完整深色主题使用同一套语义角色。
- 重写 `dndl.css` 的按钮、面板、状态、表格、标签、代码块、提示、浮层、页头、顶栏与页脚；组件在纸面/墨面自动换 Token。
- `js/dndl.js` 保持原生渐进增强，新增分类筛选、演示表单提交、实时表单摘要、提示触发与刷新反馈。
- `assets/icons.svg` 重绘为 40 个 24 视口线性图标（1.75 描边）。
- 新增 `assets/favicon.svg`、`assets/mark.svg`。

### 文档与模板

- 重写 `index.html`、`foundations.html`、`components.html`；新增 `templates.html` 与四个模板页：控制台、目录、表单、档案。
- 新增 `template.css` 与 `tools/serve.mjs` 本地静态服务。
- 新增 `SPEC.md`、`SKILL.md`、`README.md`、`AGENTS.md`、`THIRD-PARTY.md`。
- 当前构建截图位于 `assets/screenshots/`。

### 未包含

- 无构建系统、无包管理器依赖、无服务端逻辑。
- 不含游戏素材、官方商标、官方字体或非商业许可项目的代码。
