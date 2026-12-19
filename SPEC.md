# DNDL 4.0 规范

DNDL 4.0 是一套以《明日方舟：终末地》工业视觉语言为主干的通用软件设计系统。它只有一套语法：纸面承载阅读与表单，墨面承载命令栏、封面与页头；黄色只作填充；默认直角，切角只留给可点对象。

DNDL 2.0 与 3.0 不再作为继承基础，旧规范归档在 `archive/dndl-3.0/`，只供查阅历史。

## 0. 三层

| 层 | 文件 | 职责 |
| --- | --- | --- |
| Tokens | `tokens.css` | 所有数值与语义角色。唯一数值来源。 |
| Implementation | `dndl.css`、`js/dndl.js`、`assets/` | 组件结构、状态、交互与图标。 |
| Rules | 本文件、`SKILL.md`、`AGENTS.md` | 使用边界、验收与禁止项。 |

消费方整目录复制固定层，不手改数值。页面只写自有前缀的布局类，只消费语义 Token，不写十六进制颜色。数值修改必须同步 SPEC 与 CHANGELOG。

## 1. 视觉立场

- **单一来源**：只以《明日方舟：终末地》的工业界面语法为主干，不引入 Metro、Fluent、Material 或旧版 Paper 主题，不做多主题融合。
- **信息先于装饰**：每一个编号、标记、分割线、切角都必须承担分组、方位或状态含义。没有含义就不画。
- **几何区分对象**：直角属于内容与容器；切角属于可点击、可操作的对象。三色条只在页顶与详情标题下出现。
- **黄色是填充**：`#fffa00` 只用于当前项、主操作、选中块与警示块，不作正文色、不作渐变、不作发光。单屏面积保持克制。
- **红是删除**：红色只用于破坏性操作与错误状态；成功与警告用墨色、薄荷条或黄块表达，不另造语义色。
- **真实内容**：演示或静态数据必须标注。不编造实时状态、数量、更新时间或用户评价。

## 2. 表面

| 表面 | 属性 | 背景 | 用途 |
| --- | --- | --- | --- |
| 纸面 | 默认 / `data-surface="paper"` | `#f4f4f2` | 正文、表单、目录、档案 |
| 墨面区域 | `data-surface="ink"` | `#191919` | 命令栏、封面、页头、深色面板 |
| 整页深色 | `:root[data-theme="dark"]` | `#191919` | 需要长时间深色工作的工具 |

墨面可以嵌在纸面中；嵌套的 `data-surface="paper"` 会恢复纸面角色。组件在任意表面自动换用当前 Token，不为深色另写一套类名。

## 3. 色彩

- **纸面**：canvas `#f4f4f2`，surface/raised `#ffffff`，sunken `#e4e4e0`，ink `#161616`，secondary/muted `#5c5c5c`，line `#d9d9d6`，line-strong `#161616`。
- **墨面**：canvas `#191919`，surface `#222222`，raised `#2a2a2a`，sunken `#2e2e2e`，ink `#ededed`，secondary/muted `#a3a3a3`，line `#353535`，line-strong `#ededed`。
- **常量**：accent `#fffa00`，on-accent `#161616`，tri-a `#ff00f0`，tri-b `#fffa00`，tri-c `#00ffa2`，red-fill `#b3261e`，on-red `#ffffff`。
- **命令栏**：`#161616` 背景、`#ededed` 文字、`#a3a3a3` 次文字、`#353535` 分割线，两种表面上都不变。
- 语义角色 `success/warning/info` 在 4.0 中映射到墨色与黄色（软底为 sunken 或 accent），不另设绿/蓝/紫。状态必须同时有文字或形状，不能只靠颜色。

## 4. 字体与排版

三个字族，四个角色：

| 角色 | 字族 | 用法 |
| --- | --- | --- |
| Display | Saira（可变宽度，125% 宽体）800 | 页面主标题、Wordmark、章节号、统计数字、编号 |
| Sans | Noto Sans SC | 中文标题、正文、控件、表格 |
| Mono | IBM Plex Mono | 时间戳、编号、代码、元数据、label |

- 标题采用 Saira 宽体大写压住中文副标题：拉丁负责体量与结构，中文负责信息。中文标题用 700–800，不套用宽体拉伸。
- Display 字号 `clamp(3rem, 8.6vw, 8rem)`，Title `clamp(2rem, 4vw, 2.5rem)`；正文 15px / 1.85，UI 行高 1.6，标题 1.25，展示 0.95。
- 12px 是中文最小值；11px 只用于字距放大的拉丁或数字 label，且字距不小于 0.08em。
- 正文行宽上限 `40em`。长文、表单、目录各自选择行宽，不把内容拉满整屏。
- 编号、时间、指标使用等宽或 Display，tabular 对齐。
- 眉标写作 `// NAME`（等宽大写 + 小号中英配对），不堆叠无意义的英文装饰。编号、字段名等英文只在真实充当标签时出现。

## 5. 几何

- 默认圆角 0。任何卡片、输入框、面板、按钮不得改成圆角或胶囊。
- 切角（`clip-path`）只用于按钮、分段选中项等可点对象，尺寸 7px（小）或 8px（中）。容器、面板、输入框保持直角。切角意味着可点，不可点的装饰不得切角。
- 描边 1px，强调 2px；分割线是主要的结构手段：章节底线用墨色，列表行用浅线。
- 三色条（品红/黄/薄荷，各 3px）只出现在页面顶边与详情标题下方，作为系统签名，不作为任意装饰。
- 斜线纹（hatch）与等高线只作低对比背景，不能影响文字对比度。
- 阴影为 `none`。层级由边框、墨色底与切角表达，不使用模糊投影、发光或玻璃亚克力。

## 6. 间距与布局

- 间距只取 4px 倍数：`--dndl-space-1..13` = 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128。
- 最大宽度 1440px；gutter 16px，宽屏 40px；topbar 高 56px；栏间距 20/32px。
- 控件高度：32（小）/40（默认）/48（大）；触控目标不小于 44px。
- 页面必须明确选择构图（见模板）：控制台、目录、表单、档案。不同产品与功能允许不同构图，但不得改变语法。
- 禁止所有页面套同一个布局模板。列表、详情、表单、长文、仪表盘各自有合适的密度与主次关系。

## 7. 组件清单

基础组件位于 `dndl.css`，全部为原生 CSS 与渐进增强 JS，不依赖框架。

- 按钮：`.dndl-btn` 默认、`.dndl-btn--primary`、`--signal`、`--outline`、`--ghost`、`--danger`；尺寸 `--sm`/默认/`--lg`；图标按钮 `--icon` 必须有 `aria-label`。一个视图只保留一个主要操作。
- 表单：`.dndl-field`、`.dndl-input`、`.dndl-select`、`.dndl-textarea`、`.dndl-input-group`、`.dndl-check`、`.dndl-radio`、`.dndl-choice`、`.dndl-switch`、`.dndl-seg`、`.dndl-searchbar`。标签在上，帮助文字在下，错误信息替换帮助并配图标与 `aria-invalid="true"`。
- 布局与结构：`.dndl-container`、`.dndl-section`、`.dndl-page-head`、`.dndl-section-head`、`.dndl-topbar`、`.dndl-footer`、`.dndl-doc-nav`、`.dndl-rail`。
- 展示：`.dndl-panel`（`--cut`/`--plain`/`--accent-top`/`--selected`）、`.dndl-card`、`.dndl-stat`、`.dndl-table`、`.dndl-kv`、`.dndl-tag`、`.dndl-status`、`.dndl-progress`、`.dndl-code`、`.dndl-log`、`.dndl-timeline`、`.dndl-note`。
- 导航与反馈：`.dndl-tabs`、`.dndl-accordion`、`.dndl-pagination`、`.dndl-empty`、`.dndl-skeleton`、`.dndl-dialog`、`.dndl-drawer`、`.dndl-menu`、`.dndl-toast`、`.dndl-tooltip`。
- 图标：`assets/icons.svg`，40 个 24 视口线性图标，`stroke: currentColor`，1.75 描边，方形端点。只用于功能性控件与状态，不用于标题装饰。
- 运行时的数据钩子：`data-dndl-dialog-open`、`data-dndl-dialog-close`、`data-dndl-tabs`、`data-dndl-seg`、`data-dndl-menu-toggle`、`data-dndl-copy`、`data-filter-item`/`data-filter-cat`、`data-dndl-filter`、`data-dndl-toast`、`data-dndl-refresh`、`data-dndl-demo-form`、`data-dndl-review`。页面关闭 JS 后仍必须可读、可操作。

## 8. 动效

- 短促、机械、无回弹：100ms（瞬时反馈）/200ms（悬停、聚焦、擦入）/280ms（面板、状态变化）/320ms（覆盖层进入）/360ms（较大位移）。
- 缓动：`--dndl-ease-out`、`--dndl-ease-mech`、`--dndl-ease-snap`。禁止弹簧、回弹与弹性缩放。
- 只做解释状态的动效：悬停擦入、展开、切换、校验反馈、加载指示。禁止装饰性循环动画、滚动劫持与全页视差。
- `prefers-reduced-motion: reduce` 下位移与过渡归零，加载指示退化为静态或低频提示。

## 9. 无障碍

- 焦点必须可见：2px 实线 `--dndl-focus`，偏移 2px，在深色表面自动变黄。
- Dialog、抽屉、菜单支持 Esc 关闭并把焦点还给触发元素；点击遮罩关闭。
- 所有图标按钮有 `aria-label`；装饰性 SVG 有 `aria-hidden="true"` 与 `focusable="false"`。
- 状态不能只靠颜色。对比度：正文 ≥ 4.5:1，大字 ≥ 3:1。
- 语义结构：一个页面一个 `h1`；导航链接当前项用 `aria-current="page"`；表单 label 与控件通过 `for/id` 关联。

## 10. 验收

一个页面或组件完成前必须逐项确认：

1. 真实构建/运行后可打开，控制台无错误，无 404。
2. 1440px 与 390px 视口无横向溢出，无内容被固定宽高裁切。
3. 字体加载成功（Saira、Noto Sans SC、IBM Plex Mono）。
4. 主操作唯一；切角只出现在可点对象；无圆角、渐变、发光、模糊阴影。
5. 页面样式无十六进制颜色；间距为 4 的倍数 Token。
6. 键盘走查：Tab 顺序、焦点可见、Esc 关闭浮层并归还焦点、方向键可切换菜单和标签页。
7. 空、错、加载状态与正常态使用同一布局，不跳版。
8. 中文 12px 下限；标签可读；无未标注的演示数据。
9. 截图留存并实际查看，不能只凭构建通过判定视觉完成。
10. 不修改业务逻辑、数据、权限与 API 兼容性。

## 11. 不使用

- 不使用游戏解包素材、官方商标、官方字体二进制或受限资源。Saira 来自 SIL OFL 1.1，Noto Sans SC 与 IBM Plex Mono 来自 SIL OFL / Apache 2.0。
- 不使用 `endfield-ui-skill` 的代码或模板（PolyForm Noncommercial 1.0.0）。只参考其方法并在本仓库重写。
- 不使用卡片堆叠仪表盘、无意义渐变、大圆角、发光、营销式首页、装饰性英文眉标与空泛宣传文案。
