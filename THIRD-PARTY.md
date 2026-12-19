# 研究来源、版本与许可

DNDL 4.0 在改造前对以下五个开源项目做了源码、样式、组件、模板与 Skill 的阅读，并在本仓库重写实现。下表记录 2026-12-19 核对时的远端、HEAD、许可与使用边界。

| 项目 | 远端 | HEAD | 许可 | 本仓库使用方式 |
| --- | --- | --- | --- | --- |
| prts-design | https://github.com/MooncellWiki/prts-design | `a2d4853263e4863bf9c86f2d239ceaeaf281bd4a`（v0.1.39） | MIT（© 2026-present MooncellWiki） | 阅读 tokens、组件结构与文档组织；未复制素材与官网字体 |
| ak-ui | https://github.com/YunYouJun/ak-ui | `ae5d2bd310844f9a75e3130c2055ea0f805caa86`（@yunyoujun/ak-ui 1.1.0） | MIT（© 2019 云游君） | 阅读语义 token 与组件状态模型；未复制展示图 |
| zhou-flavor-design | https://github.com/shuiyu67/zhou-flavor-design | `b644b075fe93218a180a06a371025aa0c98df5b7` | MIT | 阅读构图与平面排版方法；未复制 SVG |
| arknights-ui | https://github.com/mashirozx/arknights-ui | `8fb68d35992467c0cca9de953c5bd6227c316b97` | MIT（代码，© 2019 Mashiro） | 仅阅读界面比例与层级；其游戏逆向贴图与立绘未使用 |
| endfield-ui-skill | https://github.com/hhikr/endfield-ui-skill | `09b4d981c99a7ed76344b60225416e7a99320fdf` | PolyForm Noncommercial 1.0.0（根 LICENSE） | 仅作为方法与视觉规则参照（主语言方向）；代码、CSS 与模板未复制 |

## 说明

- **代码许可不等于素材版权。** 游戏贴图、立绘、官方字体与商标归鹰角网络或各权利人所有。上述 MIT 项目的许可只覆盖其作者代码。本仓库不含任何游戏解包素材、官方截图、官方商标或官方字体。
- **endfield-ui-skill 的许可存在内部冲突**：根 LICENSE 与 README 为 PolyForm Noncommercial 1.0.0，其 SKILL.md 曾写可自由使用。本仓库按根 LICENSE 执行，不复制其代码、CSS、token 文件或模板。
- **Saira** 字体由 `endfield-ui-skill` 的模板目录随附，许可为 SIL Open Font License 1.1，许可全文见 `assets/fonts/Saira-OFL.txt`。Saira 本身属于 Google Fonts / Omnibus-Type。
- **Noto Sans SC** 与 **IBM Plex Mono** 子集字体来自既有 DNDL 资源，分别为 SIL Open Font License 1.1 与 SIL Open Font License 1.1（IBM Plex 使用 SIL OFL 1.1）。字体子集仅包含本仓库页面实际使用的字形范围。
- 研究记录位于工作区 `F:/dev/research/DNDL-4.0-RESEARCH.md`，包含逐仓库源码阅读结论、截图与版本证据，不属于本仓库发布内容。
- 本文件不是法律意见；再分发或商用前请按各项目仓库的最新 LICENSE 复核。
