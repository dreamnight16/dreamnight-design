# DNDL 2.0 — Language

> Information as Interface. 对象先于组件，语法先于页面。

DNDL 2.0.0 是一套可迁移的通用产品设计语言，不是一张首页，也不是四套皮肤。它由四个真实产品验证：SIGNAL（音乐内容浏览）、BUGSHOT（截图工具）、FIELD LAB（高密度实验台）、DREAM（个人企划页）。本仓库只发布语言本身、规格页与对象实验室，不附带四个完整应用。

## 1. 核心链

```
OBJECT → PROPERTY → RELATION → ACTION → SPACE
```

不从卡片开始。先回答：这是什么信息对象；它有哪些属性；它和谁发生关系；它能执行什么动作；它落在哪一层空间。控件、token、动画只负责支撑这条链。

### 对象解剖

| 层 | 问题 | SIGNAL 例子 | BUGSHOT 例子 | FIELD LAB 例子 | DREAM 例子 |
| --- | --- | --- | --- | --- | --- |
| CONTENT | 它是什么 | 一首曲目 | 一块截图选区 | 一次 run | 一个作品 |
| PROPERTY | 它有哪些值 | 标题 / 118 BPM / F# minor | 1440×900 / 3 marks / PNG | loss .184 / 92.4% | 标题 / 年份 / stack |
| RELATION | 它属于谁 | 灯屋 / 19:20 节目 / deck 01 | 画框 / 标注 / 导出 | 18 runs / workspace field-07 | 轨道节点 / 同属 R5 |
| ACTION | 它能做什么 | 展开 / 播放 / 飞行 | 框选 / 标注 / 导出 | 打开记录 / 复制命令 | 打开作品 / 展开档案 |
| SPACE | 它在哪里 | 列表 ↔ 底部播放器 | 画布 ↔ inspector | KPI ↔ 曲线 ↔ 表格 | 轨道 ↔ 列表 ↔ 详情 |

## 2. 四个产品，一个语法

| 产品 | 主体构图 | 密度 | 形状重点 | 空间 / 运动 |
| --- | --- | --- | --- | --- |
| SIGNAL | 曲目与色带 | 中 | 长条 / 圆角 / 单字方块 | 原位展开 / 邻项退让 / 封面飞行 |
| BUGSHOT | 画布与标注 | 高 | 视角 / 圆角面板 / 图形徽标 | 画布坐标系 / 图层顺序 / 撤销重做 |
| FIELD LAB | 指标与记录 | 高 | 大圆角数据板 / 细分隔线 | 同一阅读轴 / 行内条件展开 |
| DREAM | 作品与轨道 | 低 | 拱形 / 花瓣 / 弱边界 | 轨道节点 / 原位作品记录 / 滚动叙事 |

它们不共享布局，只共享形状角色、字级、颜色语义、材质规则、运动曲线和空间关系。

## 3. 八个支撑层

1. **SHAPE** — 切角、块、芯片、板、带、拱、胶囊、花瓣、叶、气泡。形状回答身份与动作。
2. **TYPE** — Dela 负责主体，M PLUS Rounded 负责控件与数字，Zen Maru 负责日文与情绪，Noto 负责阅读，Plex Mono 负责证据。
3. **COLOUR** — 品牌、功能、内容三类角色。状态有颜色，正文没有。
4. **MATERIAL** — 实色板、1–1.5px 边线、硬偏移影、层序与遮挡。没有渐变、颗粒、玻璃堆叠。
5. **MOTION** — M3 Expressive Web 回退曲线：spatial 350/500/650ms，effects 150/200ms。展开从点击位长出，合拢沿原路返回。
6. **SPACE** — 对象、层、相机。2.5D 视差跟随对象，不跟随背景；深度必须解释真实的前后关系。
7. **COMPOSITION** — 非对称、一个主体、留白与密度由产品决定。每页一个主体，不套同一网格。
8. **MOTIF** — SPARK / PETAL / ORBIT / BUBBLE / BEAT / KANA。六种母题都落在控件、状态或内容上。

## 4. Token 三层

```
REFERENCE  --ref-blue: #4238FF
SYSTEM     --sys-primary: var(--ref-blue)
COMPONENT  .d-btn { --btn-bg: var(--sys-primary) }
STATE      .d-btn:hover { box-shadow: 6px 7px 0 var(--btn-edge) }
```

命名的不是颜色，是用途。值可以换，角色不能换。前两层由 `tokens.json` 生成到 `css/dndl.css` 的 `@tokens` 标记块；组件决策记录在 `tokens.json` 的 `components`，具体声明留在组件自己的规则里（如 `--btn-*`），没有全局 `--comp-*` 层。改完运行 `npm run build`，提交前运行 `npm run check`。

## 5. 运动规则

| 类型 | 时长 | 曲线 |
| --- | --- | --- |
| FAST SPATIAL | 350ms | cubic-bezier(.42,1.67,.21,.90) |
| DEFAULT SPATIAL | 500ms | cubic-bezier(.38,1.21,.22,1.00) |
| SLOW SPATIAL | 650ms | cubic-bezier(.39,1.29,.35,.98) |
| FAST EFFECTS | 150ms | cubic-bezier(.31,.94,.34,1.00) |
| DEFAULT EFFECTS | 200ms | cubic-bezier(.34,.80,.34,1.00) |

- 空间可以过冲，效果不过冲。
- 展开从点击对象的位置和尺寸开始；关闭回到同一对象，不回到页面顶部。
- 动画可中断、可反向；`prefers-reduced-motion` 下全部降级为静态。

## 6. 表达强度

`functional` / `expressive` / `artistic` 是连续轴，不是三套主题。每个产品取不同数值，但不删除角色。参考值见 tokens.json 的 `expression.presets`。

## 7. 边界

- 当前空间是每页 2.5D 相机，不是跨页连续 3D。
- 共享元素飞行与邻项退让只在 SIGNAL 完整验证；其余产品保留机制，但未全部接线。
- Safari / Firefox / 真机读屏 / 触摸 / 低端 GPU 未完成实测。
- Dela Gothic One 仍为完整字体，未子集化。
- 组件 API 尚未冻结；本版本交付的是语法、核心 CSS/JS、四个产品与规格页。

## 8. 入口

- 语言页：`language/`
- 对象实验室：`system/`
- Token 消费者示例：`examples/token-gallery.html`
- 四个产品的验证记录：[docs/CROSS-PRODUCT.md](docs/CROSS-PRODUCT.md)
- Token 生成：`scripts/build-tokens.mjs`（`npm run build` / `npm run check`）
- 采用指南：[ADOPTION.md](ADOPTION.md)
- 变更记录：[CHANGELOG.md](CHANGELOG.md)
