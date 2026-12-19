# 跨平台实现

DNDL 4.0 的数值只来自 `tokens.css`；组件实现位于 Web 固定层。其他平台读取同一份导出结果，不自建第二套配色或主题。

## 导出

```bash
node tools/export-tokens.mjs
node tools/verify.mjs
```

| 文件 | 消费方 | 用法 |
| --- | --- | --- |
| `tokens.json` | 任意平台 / 工具 | `tokens.base` 为与表面无关的数值（157 项）；`tokens.paper` 与 `tokens.ink` 为已解析的完整语义表（各 215 项）。 |
| `dist/qt/dndl4_tokens.h` | Qt / C++17 | 命名空间 `dndl4`：`dndl4::paper(name)`、`dndl4::ink(name)`、`dndl4::value(name, dark)` 返回 `std::string_view`（CSS 字符串）。 |
| `dist/unity/Dndl4Tokens.cs` | Unity / C# | 命名空间 `DreamNight.DNDL`：`Dndl4Tokens.Get("--dndl-canvas", dark)` 返回字符串；`Dndl4Tokens.Paper` / `Ink` 字典可直接读取。 |

## 表面模型

- **paper**：默认浅色工作区，承载阅读、表单和列表。
- **ink**：深色区块（`data-surface="ink"`）与全页深色主题（`data-theme="dark"`）共用同一组 ink 值。
- 深色页面内的 paper 嵌套块会恢复 paper 值。原生端没有嵌套需求时，一个界面选 paper 或 ink 之一作为底色，再按角色取值。
- 命令栏令牌（`--dndl-header-`*）在两种表面下值相同。

## 各平台约束

**Web / Electron / Capacitor**
- 直接复制 `tokens.css`、`dndl.css`、`js/dndl.js`、`assets/icons.svg`、`assets/fonts/`，保持相对路径。
- 页面样式只消费 `var(--dndl-*)`；不写十六进制颜色、非令牌圆角、阴影、渐变或 `!important`。
- 切换深色只用 `:root[data-theme="dark"]` 或 `data-surface`，不复制深色样式表。
- 引用脚本一次；`js/dndl.js` 加载后自动绑定页面钩子。

**Qt**
- 从 `dndl4_tokens.h` 读取字符串并解析为 `QColor`、整数像素与缓动参数；不要逐项手抄颜色。
- QSS 无自定义属性，可用占位符（如 `{canvas}`）在加载时替换，或由 C++ 生成样式表。
- 几何：直角；无切角、无斜带；圆角 0；阴影 `none`；不使用模糊或发光。
- 控件高度 24 / 30 / 36 / 44 / 48px；触摸目标不小于 44px；焦点环 2px。
- 状态不能只靠颜色：选中、错误、运行状态同时改变文字、边框或形状。
- 字体使用 Saira、Noto Sans SC、IBM Plex Mono；中文不小于 12px。

**Unity**
- 只做令牌常量对齐，不把 Web 的 DOM 结构照搬到游戏 HUD。
- 产品保留自己的 HUD 布局与交互；颜色、字号、间距、动效时长从 `Dndl4Tokens` 取值。
- 直角、无切角、无发光、无模糊、无渐变；强调色只作功能与状态。
- Unity 运行态需要在有许可的编辑器中验证；当前仅完成导出与接入说明，未在 Unity 编辑器中运行。
- Qt 头文件已用 g++ 16.1.0（C++17）编译并核对 215 个令牌与纸面/终端取值；尚未在具体 Qt 产品中联调。

## 平台验收

1. `node tools/verify.mjs` 通过（令牌一致、页面 CSS 无禁用写法）。
2. 真实运行并截图：桌面 1440×900、移动 390×844；Qt / Unity 至少覆盖主界面与一个浮层或状态。
3. 键盘焦点可见；Dialog 与菜单 Esc 关闭并归还焦点。
4. 界面与 `template-*.html` 对照：层级、构图、留白和状态反馈属于同一语言，而不是只有颜色相同。
