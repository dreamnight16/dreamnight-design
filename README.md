# DNDL 3.0 · Precision Paper

DNDL 3.0 是 DreamNight Design Language 的生产级候选版本。它把设计收敛为三件事：**固定层、配置层、产品层**。默认实现已经达到交付品质，Agent 与开发者先复用，再证明需要改动。

- 思想与工程基础：DNDL 1.0
- 视觉与交互主参考：明日方舟 UI / ak-ui
- 字体与信息设计参考：千仓 QIANSI
- 状态：`3.0.0-rc.1` · 候选冻结 · 2026-12-08
- 2.0：已归档为实验性研究成果，不再作为默认生产语言

## 快速开始

```bash
node tools/serve.mjs 4173
# http://127.0.0.1:4173/
```

在一个新页面中按顺序引入三个文件，并使用与参考页相同的外壳：

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="dndl.css">
<link rel="stylesheet" href="pages.css"> <!-- 仅参考页面需要；产品应写自己的页面样式 -->

<html data-theme="paper">   <!-- 或 terminal -->
<html data-density="compact"> <!-- 可选：compact / comfortable -->
```

从 `pages/components.html` 复制控件，不要在页面里重画按钮、输入框、表格。完整执行口径见 [SPEC.html](SPEC.html)。

## 仓库地图

| 路径 | 内容 |
| --- | --- |
| `SPEC.html` | 106 条正式候选规范，16 章，含条款 ID 与验收方式 |
| `tokens.css` / `tokens.json` | 141 个设计 Token；JSON 由 `tools/build-tokens.mjs` 生成 |
| `dndl.css` | 基础样式、22 个章节、全部核心组件 |
| `pages.css` | 七个参考页面的产品层样式（不是固定层） |
| `js/dndl.js` | 无依赖增强：主题、密度、Dialog、Tabs、菜单、原位展开、视差、倾斜 |
| `dist/qt/` | 由 `tokens.css` 生成的 Qt 头文件（133 Token + 6 密度覆盖） |
| `examples/` | 消费方最小示例：Qt 头文件编译与断言 |
| `pages/` | 7 个参考页面：档案、浏览、工具、设置、实验、企划、组件 |
| `assets/` | 四种字体子集、图标、原创抽象媒体 |
| `docs/` | AI 接入、迁移、视觉验收、第三方来源、2.0 归档 |
| `tools/` | 静态服务器、视觉回归、Token 构建与检查、Qt 导出 |
| `screenshots/` | 真实浏览器截图与 `report.json` |
| `migration/` | 一个真实项目的迁移验证（爱丽丝生日会 About 页） |
| `archive/` | DNDL 1.0 源码与 2.0 发布/研究归档；只作历史资料 |

## 版本与历史

| 版本 | 位置 | 状态 |
| --- | --- | --- |
| `3.0.0-rc.1` | 本仓库根目录 | 当前生产候选 |
| `2.0.0` | [`archive/dndl-2.0/`](archive/dndl-2.0/)、tag `v2.0.0` | 实验性研究归档，不再作为默认设计语言 |
| `1.1.0` | [`archive/dndl-1.0/`](archive/dndl-1.0/)、tag `v1.1.0` | DNDL 3.0 的思想与工程基础 |

2.0 的发布、文档与实验记录保留在归档中；完整清单与来源见 [`archive/README.md`](archive/README.md)。现行规范只看根目录的 `SPEC.html`、`AGENTS.md` 与 `docs/`，不要从 `archive/` 读取执行规则。

## 验收

```bash
node tools/serve.mjs 4173
node tools/verify.mjs
node tools/verify-migration.mjs
```

`screenshots/report.json` 的 `pass.all` 必须为 `true`。覆盖 8 个页面、纸面/终端、桌面/移动、交互、对比度、链接、字体与资源。当前结果与已知边界见 [docs/VISUAL-QA.md](docs/VISUAL-QA.md)。

## 给 Agent 的入口

1. 读 [AGENTS.md](AGENTS.md) 的硬规则。
2. 读 [docs/AI-GUIDE.md](docs/AI-GUIDE.md) 的十分钟接入路径。
3. 打开 [pages/components.html](pages/components.html)，复制默认实现。
4. 只改配置层 Token 与产品层结构；固定层不动。
5. 交付前跑 `tools/verify.mjs`，附截图与剩余风险。

不要从阅读 2.0 设计史开始。旧文档在 `archive/`，只作为研究资料。

## 许可

MIT，继承自 DNDL 1.0。第三方字体与参考项目许可见 [docs/THIRD-PARTY.md](docs/THIRD-PARTY.md)。