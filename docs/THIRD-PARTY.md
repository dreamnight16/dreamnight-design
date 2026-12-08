# 第三方来源与许可 · DNDL 3.0

DNDL 3.0 的代码与文档以 MIT 发布。以下来源影响了设计或提供了可复用实现；发行时保留本文件。

## 设计来源

### DNDL 1.0

- 仓库：https://github.com/dreamnight16/dreamnight-design
- 版本：v1.1.0，commit `3d0658e6`
- 许可：MIT，Copyright (c) 2026 DreamNight
- 使用：设计哲学、品牌色板、Token 结构、材质与动效原则、AGENTS 约束。
- 本地归档：`archive/dndl-1.0/`

### 明日方舟 UI / ak-ui

- 仓库：https://github.com/YunYouJun/ak-ui
- 版本：v1.1.0
- 许可：MIT，Copyright (c) 2019 云游君
- 使用：多层视差控制器的实现思路（`data-depth` 层、指针归一化、rAF 合并、减少动态回退）、CSS 3D 透视、工业控件与信息面板的视觉语言。
- 未使用：游戏 logo、角色、商业美术、固定菜单布局。
- 本地研究副本（归档，不参与构建）：`archive/dndl-2.0/experiments/DNDL2-视觉实验/upstream/ak-ui/`

### 千仓 QIANSI / Intelligent_Warehousing

- 仓库：https://github.com/SBTstudio/Intelligent_Warehousing
- 许可：MIT，Copyright (c) 2026 SBTstudio
- 使用：宋体标题 + 无衬线正文 + 窄体数字 + 等宽技术信息的四角色分工，编辑式排版、线条与边界、信息密度、青色信号。
- 未使用：纸墨、山水、印章、装帧作为强制风格。
- 本地研究副本（归档，不参与构建）：`archive/dndl-2.0/experiments/DNDL2-精修/refs/intelligent-warehousing/`

### DNDL 2.0

- 本仓库 `archive/dndl-2.0/`，版本 2.0.0，2026-12-05。
- 许可：MIT。
- 定位：实验性设计语言研究成果。除经回归验证的独立能力与失败教训外，不作为 3.0 的默认视觉来源。

## 字体

| 字体 | 文件 | 许可 | 来源 |
| --- | --- | --- | --- |
| Noto Serif SC | `assets/noto-serif-sc-sub.woff2` | SIL Open Font License 1.1 | Google Fonts / Noto |
| Noto Sans SC | `assets/noto-sans-sc-sub.woff2` | SIL Open Font License 1.1 | Google Fonts / Noto |
| Oswald | `assets/oswald.woff2` | SIL Open Font License 1.1 | Google Fonts |
| IBM Plex Mono | `assets/plex-mono.woff2` | SIL Open Font License 1.1 | IBM / Google Fonts |

字体文件为页面所需字符的子集，未修改字形。OFL 允许嵌入与再分发；不得单独售卖字体。

## 图标与媒体

- `assets/icons.svg`：DNDL 3.0 原创 24×24 线性符号。
- `assets/plate-01.svg` … `plate-06.svg`：DNDL 3.0 原创抽象几何媒体，不含第三方素材。
- `assets/favicon.svg`：DNDL 3.0 原创。

## 工具

- 浏览器验证使用 Microsoft Edge / Chromium 的 CDP，不随仓库分发。
- 字体子集使用 fonttools（MIT）。
