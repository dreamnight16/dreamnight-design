# DNDL 4.0 · Tactical Archive

DNDL 4.0 是 DreamNight Design Language 的当前版本，一套以《明日方舟：终末地》工业视觉语言为主干的通用软件设计系统。它只有一套语法：纸面承载阅读与表单，墨面承载命令栏、封面与页头，黄色只作填充，默认直角、切角只给可点对象。

DNDL 2.0 与 3.0 已归档到 `archive/dndl-3.0/`，不再作为继承基础。

![DNDL 4.0 概览页](assets/screenshots/index.png)

## 包含什么

- `tokens.css`：色彩、字体、间距、几何、动效与层级 Token。
- `dndl.css`：按钮、表单、面板、表格、浮层、导航等组件实现。
- `js/dndl.js`：对话框、抽屉、菜单、标签页、筛选、复制与提示的原生渐进增强。
- `assets/icons.svg`：40 个 24 视口线性图标；`assets/fonts/`：Saira、Noto Sans SC、IBM Plex Mono。
- `index.html`、`foundations.html`、`components.html`、`templates.html`：规范与组件文档。
- `template-console.html`、`template-catalog.html`、`template-form.html`、`template-archive.html`：四种真实构图模板。
- `SPEC.md`、`SKILL.md`、`AGENTS.md`、`THIRD-PARTY.md`、`CHANGELOG.md`：规范、Agent Skill、仓库约束、来源许可与版本记录。

![控制台模板](assets/screenshots/template-console.png)
![档案模板](assets/screenshots/template-archive.png)

## 本地运行

```bash
node tools/serve.mjs 4321
# http://127.0.0.1:4321/
```

不引入构建工具与外部依赖。页面为静态 HTML + CSS + 原生 JavaScript。

## 在新项目中接入

1. 复制 `tokens.css`、`dndl.css`、`js/`、`assets/` 到项目固定层目录，保持 `dndl.css` 中的相对路径。
2. 页面引入 `tokens.css` → `dndl.css` → 项目页面 CSS。
3. 在 `components.html` 与 `template-*.html` 复制结构，改为真实内容与自有前缀的页面类。
4. 按 [SPEC.md](SPEC.md) 第 10 节与 [SKILL.md](SKILL.md) 验收。

```html
<link rel="stylesheet" href="dndl/tokens.css">
<link rel="stylesheet" href="dndl/dndl.css">
<link rel="stylesheet" href="app.css">
<script src="dndl/js/dndl.js" defer></script>
```

## 限制

- 版本为 `4.0.0-alpha.1`，仍可能调整 Token 与模板。
- 只包含自绘图标与三款开源字体，不包含游戏素材、官方商标或官方字体。
- 文档与模板是静态页面；目录筛选、表单摘要、对话框与提示在浏览器本地运行，不连接服务端。

## 许可

MIT，见 [LICENSE](LICENSE)。第三方研究与字体许可见 [THIRD-PARTY.md](THIRD-PARTY.md)。
