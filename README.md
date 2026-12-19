# DNDL 4.0 · DreamNight Design Language

以《明日方舟》本体界面语言为唯一基准的通用软件设计系统。它把方舟界面中稳定的部分——黑色命令栏、纸面与终端双表面、4px 蓝色竖条、1px 细线、粗重中文标题、克制的功能色与真实数据密度——做成可直接接入的静态 CSS、原生 JavaScript 与页面模板。

没有框架、构建步骤、外部字体 CDN 或运行时依赖。复制固定层，写页面自己的布局类即可。

![DNDL 4.0 概览页](assets/screenshots/index.png)

## 包含什么

| 路径 | 内容 |
| --- | --- |
| `tokens.css` | 215 个令牌：颜色、字体、字号、间距、几何、动效、层级与命令栏 |
| `dndl.css` | 固定层组件：顶栏、侧栏、按钮、表单、面板、表格、状态、浮层、图标与装饰 |
| `js/dndl.js` | 无依赖交互：对话框、抽屉、菜单、标签页、分段控件、筛选、复制、表单摘要与提示 |
| `assets/icons.svg` | 40 个 24px 视口线性图标，继承 `currentColor` |
| `assets/fonts/` | Noto Sans SC、Saira、IBM Plex Mono 子集；Saira 附 `Saira-OFL.txt` |
| `index.html` 等 8 页 | 概览、视觉基础、组件库、页面模板与四个完整模板页 |
| `tokens.json` | 导出令牌：`base`、`paper`、`ink` 三组 |
| `dist/qt/dndl4_tokens.h`、`dist/unity/Dndl4Tokens.cs` | Qt / C++17 与 Unity 的令牌导出 |
| `SPEC.md`、`SKILL.md`、`AGENTS.md` | 规范、AI Agent 接入 Skill 与执行规则 |
| `PLATFORMS.md`、`THIRD-PARTY.md`、`CHANGELOG.md` | 跨平台说明、研究来源与许可、版本记录 |

## 页面

- `index.html`：设计立场、系统入口、纸面/终端对照、模板入口与接入方式。
- `foundations.html`：色彩与表面、字体、几何、间距、动效、令牌与无障碍。
- `components.html`：按钮、表单、面板、数据展示、标签页、反馈、浮层与 40 个图标，全部可操作。
- `templates.html`：四种页面构图预览。
- `template-console.html`：同步控制台（深色命令页头、指标、任务队列与活动流）。
- `template-catalog.html`：规范目录（左类别栏、搜索与筛选、条目索引）。
- `template-form.html`：新建同步任务（分段表单、原生校验与实时摘要）。
- `template-archive.html`：发布说明（长文栏与右侧目录）。

| 控制台 | 档案 |
| --- | --- |
| ![同步控制台模板](assets/screenshots/template-console.png) | ![发布说明模板](assets/screenshots/template-archive.png) |

## 运行

不需要安装依赖。仓库自带一个静态文件服务器：

```bash
node tools/serve.mjs 4321
# 打开 http://127.0.0.1:4321/
```

需要 Node.js 18 或更高版本。

## 接入

1. 把 `tokens.css`、`dndl.css`、`js/dndl.js`、`assets/icons.svg`、`assets/mark.svg`、`assets/favicon.svg`、`assets/fonts/` 复制到项目的静态资源目录，保持相对路径。
2. 在页面 `<head>` 先引入 `tokens.css`，再引入 `dndl.css`，最后引入页面自有样式；在 `</body>` 前以 `defer` 引入 `js/dndl.js`。
3. 按四种构图之一组织页面，从 `components.html` 与 `template-*.html` 复制真实结构。
4. 页面 CSS 只写自有前缀的布局类，数值全部使用 `var(--dndl-*)`。
5. 用 `node tools/verify.mjs` 检查固定层纪律，再做 1440×900 与 390×844 的真实渲染验收。

完整步骤与常见错误见 `SKILL.md`，规则与数值见 `SPEC.md`。

## 校验与导出

```bash
node tools/export-tokens.mjs   # tokens.css → tokens.json、Qt 头文件、Unity 常量
node tools/verify.mjs          # 令牌一致、页面 CSS 纪律、引用与文档卫生
```

交互走查与截图在真实浏览器中人工完成，仓库不附带浏览器自动化脚本。启动 `node tools/serve.mjs 4321` 后按 `SKILL.md` 的验收步骤检查。

## 设计边界

- 默认直角，无切角、无斜带、无圆角卡片；阴影为 `none`，不使用模糊、发光、毛玻璃或渐变。
- 黄色 `#ffd800` 只作填充与状态；红色只给删除与错误；纸面主按钮为 `#0075a9` 白字。
- 页面 CSS 不写十六进制颜色、非令牌圆角、阴影或 `!important`；中文不小于 12px。
- 复制或重写参考仓库的代码时保留 MIT 声明与来源记录；不包含游戏解包素材、官方商标、官方字体或 endfield-ui-skill 的代码与模板。
- DNDL 1.0 / 2.0 / 3.0 归档在 `archive/`；终末地方向的内部草稿已作废。

## 限制

- 版本为 `4.0.0-alpha.1`，使用静态 HTML 与原生 CSS/JS，尚无 npm 包或构建产物发布。
- 字体为页面所需字形子集；新增非拉丁字符前请检查覆盖范围，必要时回退到系统中文字体。
- Unity 导出仅做令牌常量对齐，实际运行态需要在有许可的编辑器中验证；Qt 头文件为头文件级导出，未在具体产品中联调。
- 当前截图由本地静态服务器页面在真实浏览器中渲染截取（1440×900）；截图脚本不随仓库分发。

## 许可

设计系统代码与文档为 MIT。字体为 SIL Open Font License 1.1；研究来源、提交与素材版权边界见 `THIRD-PARTY.md`。
