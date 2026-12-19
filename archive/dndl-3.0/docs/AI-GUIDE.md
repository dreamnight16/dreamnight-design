# AI 接入指南 · DNDL 3.0

这份指南假设你是一个 Coding Agent，可能没有顶级视觉审美，也没有很长的上下文。它给你一条最短路径：**先复制，再配置，最后才写产品层**。

完整规则以 [../SPEC.html](../SPEC.html) 为准；本文件只解决“怎么开始”。

---

## 1. 你属于哪一档

| 能力档位 | 你能做的 | 你必须做的 |
| --- | --- | --- |
| L1 · 基础 | 改文案、换图片、填数据、调布局 | 外壳与组件原样复用；不改固定层；跑验收 |
| L2 · 配置 | 选主题、密度、尺寸、主题色 | 只改 Token；两种主题都检查；记录偏离 |
| L3 · 产品 | 设计信息架构、领域组件、特殊媒体 | 先证明现有组件不足；领域组件由 d3- 组合；写决策记录 |

不确定时按 L1 执行。L1 的正确交付，比 L3 的错误发挥有价值。

---

## 2. 十分钟路径

### 第 1 分钟：找同类页面

| 你要做的东西 | 先打开 | 不要做 |
| --- | --- | --- |
| 个人主页 / 项目档案 | `pages/project.html` | 自创一个居中大标题落地页 |
| 内容索引 / 筛选 / 搜索 | `pages/browse.html` | 把筛选器做成浮动玻璃面板 |
| 桌面工具 / 数据管理 | `pages/desktop.html` | 把表格改成卡片瀑布流 |
| 设置 / 偏好 | `pages/settings.html` | 每个设置项一张圆角卡 |
| 数据 / 科研 | `pages/lab.html` | 用 3D 图表替代可读坐标系 |
| 二次元企划 / 活动 | `pages/doujin.html` | 用游戏角色素材或复刻游戏菜单 |
| 组件与状态 | `pages/components.html` | 凭记忆写按钮和输入框 |

### 第 2–3 分钟：搭外壳

复制参考页的 `body.d3-app`、`.d3-rail`、`.d3-topbar`、`.d3-page`。保留 7 个导航入口与主题切换按钮。移动端导航由基础 CSS 处理，不要自己写汉堡菜单。

```html
<html lang="zh-CN" data-theme="paper">
<body class="d3-app">
  <aside class="d3-rail">…</aside>
  <div class="d3-frame">
    <header class="d3-topbar">…</header>
    <main id="main"><div class="d3-page">…</div></main>
  </div>
  <script src="./js/dndl.js"></script>
</body>
```

### 第 4–6 分钟：填真实内容

先写字段、单位、状态、空数据、错误和加载。没有真实数据就写静态回退，并在页面标注 `SAMPLE`。不要先写“漂亮卡片”，再往里塞假数据。

### 第 7–8 分钟：复制组件

到 `pages/components.html` 找到对应区块，复制整个结构。按钮用 `.d3-btn`，表格用 `.d3-table-wrap > table.d3-table`，表单用 `.d3-field` + label + input，弹窗用原生 `<dialog class="d3-dialog">`。

不要改组件 CSS。需要不同宽度时，改外层容器；需要不同密度时，用 `data-density`。

### 第 9 分钟：选配置

```html
<html data-theme="paper">      <!-- paper | terminal -->
<html data-density="compact">   <!-- comfortable | compact -->
```

主题色只通过覆盖 Token：

```css
:root { --d3-signal: #0e7c80; --d3-signal-ink: #075457; }
```

不要为某个页面新建一套颜色变量。

### 第 10 分钟：验收

```bash
node tools/serve.mjs 4173
node tools/verify.mjs
```

再看三张图：桌面纸面、桌面终端、390px 移动。检查：有没有横向滚动、字是不是太小、焦点是否可见、Dialog 是否能 Esc 关闭。

---

## 3. Token 怎么用

只消费语义 Token，不直接写值：

```css
/* 对 */
.card { padding: var(--d3-space-4); border: 1px solid var(--d3-line); background: var(--d3-surface); }
.title { font-family: var(--d3-font-display); font-size: var(--d3-fs-2xl); }

/* 错 */
.card { padding: 15px; border: 1px solid #ddd; background: #fff; border-radius: 12px; }
.title { font-family: "Songti SC"; font-size: 25px; }
```

常用 Token：

| 需求 | Token |
| --- | --- |
| 页面底 / 面板 / 浮起 | `--d3-canvas` / `--d3-surface` / `--d3-surface-raised` |
| 主文字 / 正文 / 元信息 | `--d3-ink` / `--d3-ink-2` / `--d3-ink-3` |
| 分割线 / 强边界 | `--d3-line` / `--d3-line-strong` |
| 信号 | `--d3-signal` / `--d3-signal-ink` |
| 语义 | `--d3-success` / `--d3-warning` / `--d3-danger` |
| 间距 | `--d3-space-1` … `--d3-space-10` |
| 控件高 | `--d3-control-sm` / `md` / `lg` |
| 字体 | `--d3-font-display` / `sans` / `narrow` / `mono` |

完整清单见 `tokens.css` 或 `tokens.json`。

---

## 4. 组件选择表

| 需求 | 组件 | 备注 |
| --- | --- | --- |
| 主操作 | `.d3-btn--primary` | 一屏一个主操作 |
| 关键状态操作 | `.d3-btn--signal` | 不等同于危险操作 |
| 次要操作 | `.d3-btn` 或 `--outline` | 不要全用 ghost |
| 破坏性操作 | `.d3-btn--danger` | 必须确认或可撤销 |
| 开关型设置 | `.d3-switch` | 即时生效；不等同 checkbox |
| 多选 | `.d3-check` | 保留原生 input |
| 单选 | `.d3-check--radio` | 同组 name |
| 数值筛选 | `.d3-range` | 显示当前值 |
| 进度 | `.d3-progress` | 不确定态不要伪造百分比 |
| 分区切换 | `.d3-tabs` | 不超过 6 个 |
| 页面导航 | `.d3-topbar__nav` | 移动端横向滚动 |
| 行内操作 | `.d3-menu` | Esc 关闭并返回焦点 |
| 数据列表 | `.d3-table` | 不是所有列表都适合卡片 |
| 结构化详情 | `.d3-panel` | 标题 + 工具条 + 内容 |
| 可点击内容块 | `.d3-card` | 整卡一个目标，内部不再放按钮 |
| 确认 / 表单 | `.d3-dialog` | 原生 dialog，不要自己造遮罩 |
| 补充说明 | `[data-tooltip]` | 不承载必要信息 |
| 状态 | `.d3-status` / `.d3-badge` | 文本必须能独立说明 |

---

## 5. 常见错误

| 错误 | 为什么错 | 正确做法 |
| --- | --- | --- |
| 给卡片加 `border-radius: 12px` | 破坏 DNDL 几何身份 | 保持 0，用 1px 线与间距分层 |
| 页面里写 `#0e7c80` | 主题切换会坏 | 用 `var(--d3-signal)` |
| 每个设置项一张卡 | 信息密度低、层级散 | 用分区标题 + 表单行 + 分割线 |
| Hero 用大渐变 + 玻璃球 | 不是 DNDL，且不可维护 | 宋体大标题 + 实体色块 + 真实信息 |
| 表格改成卡片 | 扫描效率下降 | 保留表格，移动端横向滚动 |
| 全站一种按钮 | 主次不分 | primary / default / ghost 分配 |
| 空白页写“暂无数据” | 没有下一步 | 空状态给原因与操作 |
| 编造更新时间 / 在线人数 | 违反内容规则 | 静态回退并标注 |
| 自己写 dropdown | 键盘与焦点会坏 | 用 `.d3-menu` |
| 给所有元素加动画 | 廉价且分散 | 只给状态变化 |

---

## 6. 交付前自检

- [ ] 我复用了外壳，而不是自创导航。
- [ ] 我复制了组件结构，而不是凭记忆写。
- [ ] 页面 CSS 里没有十六进制颜色、没有野生间距、没有圆角。
- [ ] 两种主题都打开过；390px 没有横向滚动。
- [ ] Tab 能走完；焦点可见；Esc 能关浮层。
- [ ] 数据有单位、口径、空/错/加载状态；没有伪造动态数据。
- [ ] `tools/verify.mjs` 的 `pass.all` 为 true。
- [ ] 偏离固定层的地方写了条款 ID、原因、影响、截图。

---

## 7. 什么时候该停下来问人

- 产品需要一种现有 21 个组件都无法表达的核心交互。
- 品牌色与可读性冲突，且无法通过 accent 解决。
- 迁移会改动业务逻辑、数据结构、权限或测试断言。
- 需要引入新的运行时框架、CDN 或外部数据源。

停下来时给出：已确认事实、已排除方案、最小复现、建议下一步。不要用“做不了”结束。
