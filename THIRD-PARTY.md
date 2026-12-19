# 研究来源、版本与许可

DNDL 4.0 以《明日方舟》本体界面语言为唯一审美基准。下表记录 2026-12-19 核对的参考仓库远端、HEAD、许可与本仓库的使用方式。源码、组件、令牌与视觉资料均经实际阅读，不只看 README。

## 参考优先级

1. 《明日方舟》本体界面与官网（最终标准）。
2. **prts-design**：核心规范与视觉基础。
3. **ak-ui**：通用组件、工程组织与令牌。
4. **zhou-flavor-design**：构图、排版与细节。
5. **arknights-ui**：原版界面比例与交互。

endfield-ui-skill 已完全移出视觉参考体系；本仓库不吸收其配色、布局、控件样式、几何结构或装饰语言。

| 项目 | 远端 | HEAD | 许可（实读） | 本仓库使用方式 |
| --- | --- | --- | --- | --- |
| prts-design | https://github.com/MooncellWiki/prts-design | `a2d4853263e4863bf9c86f2d239ceaeaf281bd4a`（v0.1.39） | MIT（© 2026-present MooncellWiki） | 核心参考：阅读 tokens、组件结构、页面组织与 PRTS 皮肤实现；独立重写 CSS/HTML，未复制游戏素材与官网字体 |
| ak-ui | https://github.com/YunYouJun/ak-ui | `ae5d2bd310844f9a75e3130c2055ea0f805caa86`（@yunyoujun/ak-ui 1.1.0） | MIT（© 2019 云游君） | 组件、工程组织与语义令牌参考；未复制展示图与游戏素材 |
| zhou-flavor-design | https://github.com/shuiyu67/zhou-flavor-design | `b644b075fe93218a180a06a371025aa0c98df5b7` | MIT | 构图与平面排版方法参考；未复制 SVG 模板与示例 |
| arknights-ui | https://github.com/mashirozx/arknights-ui | `8fb68d35992467c0cca9de953c5bd6227c316b97` | MIT（代码，© 2019 Mashiro） | 原版界面比例与层级参考；其游戏逆向贴图与立绘未使用 |
| endfield-ui-skill | https://github.com/hhikr/endfield-ui-skill | `09b4d981c99a7ed76344b60225416e7a99320fdf` | PolyForm Noncommercial 1.0.0（根 LICENSE） | 已完全移出视觉参考体系；未使用其代码、CSS、令牌、模板、配色或素材 |

## 代码许可与素材边界

- **代码许可不等于素材版权。** 游戏立绘、头像、界面贴图、截图、阵营与职业图标、罗德岛商标、官方字体（包括官网字体 Bender 与 Novecento 的 woff2）归鹰角网络或各权利人所有。上述 MIT 许可只覆盖仓库作者代码；本仓库不含任何游戏解包素材、官方截图、官方商标或官方字体。
- **endfield-ui-skill 的许可存在内部冲突**：根 LICENSE 与 README 为 PolyForm Noncommercial 1.0.0，其 SKILL.md 曾写可自由使用。本仓库按根 LICENSE 执行，且按设计决策将其完全移出参考体系，不复制其任何代码、CSS、令牌文件或模板。
- **原创图标与品牌标**：`assets/icons.svg`、`assets/mark.svg`、`assets/favicon.svg` 为本仓库原创几何绘制，不描摹游戏图标或商标。
- **运行时依赖**：无；固定层只包含静态 CSS、原生 JavaScript 与本地字体子集。

## 字体

| 字体 | 许可 | 来源说明 |
| --- | --- | --- |
| Saira（可变宽度） | SIL Open Font License 1.1，全文见 `assets/fonts/Saira-OFL.txt` | 属 Google Fonts / Omnibus-Type；本项目早期选定的字体资源，与视觉参考方向无关 |
| Noto Sans SC（子集） | SIL Open Font License 1.1 | 沿用既有 DNDL 资源；子集仅覆盖当前页面用到的汉字与标点 |
| IBM Plex Mono（子集） | SIL Open Font License 1.1 | 沿用既有 DNDL 资源；子集覆盖当前页面用到的拉丁字符 |

官方游戏字体 Bender、Novecento 不随系统分发，也不在仓库中。`Noto Sans SC` 与 `IBM Plex Mono` 的 OFL 许可全文目前未随仓库分发；对外再分发字体子集前需补齐对应许可文本。

## 研究记录

逐仓库的调研笔记、版本证据与参考仓库克隆不随本仓库分发；本仓库的公开来源摘要见上表。

本文件是工程风险记录，不是法律意见；再分发或商用前请按各项目仓库最新 LICENSE 复核。
