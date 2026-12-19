---
name: dndl
description: 按 DNDL 4.0（以《明日方舟》本体界面语法为唯一基准的通用设计系统）设计、改造或审查 DreamNight 的 Web、Electron、Qt 与 Unity 界面。触发场景：新建或重写页面、迁移旧 DNDL 版本、清理 AI 味界面与文案、新增组件、设计验收。
---

# DNDL 4.0 接入 Skill

DNDL 4.0 的视觉来源是《明日方舟》本体界面语言，主要参考 PRTS Design（核心规范与视觉基础）、ak-ui（组件与令牌）、zhou-flavor-design（构图与排版）、arknights-ui（原版比例与交互）。终末地相关方向已完全移除。

视觉目标只有三个：**统一、好看、可用**。不做多主题融合，不把风格简化成“黑白灰 + 斜切角 + 工业装饰”。

## 读什么

1. `SPEC.md`：数值、组件、构图、文案与验收规则。
2. `foundations.html`、`components.html`：真实渲染的令牌与组件，复制结构而不是凭记忆重写。
3. `template-console.html`、`template-catalog.html`、`template-form.html`、`template-archive.html`：四种页面构图。
4. `tokens.css`、`dndl.css`、`js/dndl.js`：固定层实现。
5. 目标项目的真实功能、数据、既有测试、路由与组件。

## 接入步骤

1. **查基线**：确认分支、HEAD、工作树；有未提交改动先停下问清归属。
2. **看真实项目**：读路由、入口 HTML/CSS/JS、组件树和测试；记录所有页面、弹窗、隐藏页与移动端样式。
3. **复制固定层**：把 `tokens.css`、`dndl.css`、`js/dndl.js`、`assets/icons.svg`、`assets/mark.svg`、`assets/favicon.svg`、`assets/fonts/` 放进项目静态资源目录，保持相对路径。移除项目内旧 vendor 目录（如 `public/vendor/dndl3`），同时改所有引用。
4. **重建外壳**：命令顶栏（近黑）+ 侧栏（200px）+ 主内容区（最大 1240px）+ 页脚。从模板页复制真实结构。
5. **按页面类型重排内容**：
   - 监控/队列/工作台 → 控制台构图：深色命令页头、指标条、密表格与右栏活动。
   - 检索/列表/文档索引 → 目录构图：页头信息 + 左侧类别/筛选 + 纵向条目。
   - 设置/新建/编辑 → 表单构图：分段表单 + 右侧摘要或说明；错误态真实可见。
   - 长文/说明/关于 → 档案构图：文档头元信息 + 长文栏 + 目录侧栏。
   - 不要把每个页面套成同一模板；同一产品可组合构图，但视觉语法一致。
6. **迁移组件**：逐类映射到 `dndl-*` 结构（按钮、表单、面板、表格、标签、状态、对话框、菜单、通知），不是只换 CSS 变量。旧前缀类全部清零。
7. **重写页面样式**：只写自有前缀布局类；颜色、间距、字号、字号行高、动效全部引用 `var(--dndl-*)`；不写十六进制颜色、非令牌圆角、阴影、渐变、`!important`。
8. **文案审计**：按 SPEC 第 11 节逐条清理，包括 README、空状态、错误、设置说明与引导文案。
9. **验证**：构建/类型检查/测试全跑；启动真实服务或应用，用浏览器真实渲染 1440×900 与 390×844 截图；交互走查；更新文档与截图。
10. **提交**：本地分支提交，不推送、不部署（除非用户明确授权）。

## 硬规则

- 圆角为 0；不使用切角、斜切按钮、斜带。切角相关令牌与类已不存在。
- 黄色 `#ffd800` 只作填充与状态；红色只给删除与错误；主按钮纸面用 `--dndl-primary`（白字 AA），终端用 `--dndl-accent`（黑字）。
- 无投影、无模糊、无毛玻璃、无发光、无渐变。层级由 1px 细线、4px 色条、色块与留白承担。
- 页面 CSS 不写十六进制 / rgb / hsl；不写非令牌圆角；不写 `!important`。只使用 `var(--dndl-*)`。
- 间距只用 4 的倍数令牌；中文不小于 12px；控件高 24 / 30 / 36 / 44 / 48px，触摸目标不小于 44px。
- 一个视图只能有一个主按钮；按钮文字用动词；图标按钮必须带 `aria-label`。
- 状态同时使用文字与方形点或形状，不只靠颜色。
- 焦点可见；对话框、抽屉、菜单 Esc 关闭并归还焦点；支持 `prefers-reduced-motion`。
- 演示或静态数据必须标注；不编造状态、统计、更新时间或用户评价。
- 文案自然、准确、简短；删除空泛宣传词、无信息副标题、装饰性英文与编号；不把游戏术语写进产品。
- 不复制游戏素材、官方商标、官方字体；不复制非商业许可项目（如 endfield-ui-skill）的代码与模板。
- 不修改已排除项目（天童爱丽丝生日会、Mizuki 博客）；不因视觉改动改变业务逻辑、数据、权限、API 或测试断言。

## 可以直接复制的结构

### 页面外壳

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="dndl.css">
<link rel="stylesheet" href="page.css">
...
<header class="dndl-topbar" data-surface="ink">
  <a class="dndl-brand" href="index.html" aria-label="产品名 首页">
    <img src="assets/mark.svg" alt="" width="24" height="24" class="dndl-brand__mark">
    <span class="dndl-brand__name">产品名</span>
    <span class="dndl-brand__sub">后缀或版本</span>
  </a>
  <nav class="dndl-nav" aria-label="主导航">
    <a class="dndl-nav__link" href="..." aria-current="page">当前页</a>
    <a class="dndl-nav__link" href="...">其他页</a>
  </nav>
</header>
<main class="dndl-container dndl-section">...</main>
<footer class="dndl-footer" data-surface="ink">...</footer>
<script src="js/dndl.js" defer></script>
```

### 区块标题

```html
<header class="dndl-heading">
  <div>
    <p class="dndl-kicker">SECTION</p>
    <h2 class="dndl-heading__title">区块标题</h2>
  </div>
  <span class="dndl-heading__meta">右侧元信息</span>
</header>
```

### 面板与表格

```html
<section class="dndl-panel">
  <header class="dndl-panel__head">
    <h2 class="dndl-panel__title">任务队列</h2>
    <span class="dndl-panel__meta">演示数据</span>
  </header>
  <div class="dndl-table-wrap">
    <table class="dndl-table">
      <thead><tr><th>编号</th><th>状态</th><th class="dndl-num">耗时</th></tr></thead>
      <tbody>
        <tr class="is-selected"><td>T-0042</td><td><span class="dndl-status dndl-status--running">运行中</span></td><td class="dndl-num">00:42</td></tr>
      </tbody>
    </table>
  </div>
</section>
```

### 表单与错误

```html
<div class="dndl-field">
  <label class="dndl-field__label" for="email">通知邮箱 <span class="dndl-req" aria-hidden="true">*</span></label>
  <input class="dndl-input" id="email" name="email" type="email" required
         value="ops@" aria-invalid="true" aria-describedby="email-error">
  <p class="dndl-field__error" id="email-error">请输入完整邮箱地址。</p>
</div>
```

### 交互钩子

```html
<button class="dndl-btn dndl-btn--danger" type="button" data-dndl-dialog-open="#confirm-delete">删除任务</button>
<dialog class="dndl-dialog" id="confirm-delete" aria-labelledby="confirm-delete-title">
  ...
  <button class="dndl-btn dndl-btn--outline" type="button" data-dndl-dialog-close>取消</button>
</dialog>
```

生命周期细节见 `SPEC.md` 第 9 节与 `js/dndl.js`。

## 常见错误

| 错误 | 修正 |
| --- | --- |
| 只替换 `--d3-` → `--dndl-` 或只改颜色 | 按四种构图重排页面与组件，重新截图验收 |
| 主按钮用 `#0098dc` + 白字 | 纸面用 `--dndl-primary` 白字；亮青只用于暗面 |
| 在页面 CSS 写 `#fff`、`rgba(...)` | 用 `--dndl-surface`、`--dndl-ink` 等语义令牌 |
| 给卡片加圆角、投影、渐变 | DNDL 无这些材质；用 1px 线、色条与选中角标 |
| 按钮做成切角或斜带 | 系统无切角；保持直角，用主/次/描边/危险区分 |
| 保留旧类名或旧 vendor | 清理全部旧前缀与旧目录；改前确认页面已切到新路径 |
| 一个视图多个主操作 | 只保留一个 `dndl-btn--primary`；其余用描边或幽灵 |
| 表格在 390px 竖排成一列字 | 给 `.dndl-table-wrap` 内表格设置合理最小宽度并横向滚动 |
| 用虚构数据撑页面 | 标注演示数据或显示真实空状态 |
| 文案写“开启智能之旅” | 写功能名与真实动作，如“实验记录”“管理训练任务与结果” |

## 验收命令

在固定层仓库（`dreamnight-design`）：

```bash
node tools/export-tokens.mjs   # 仅在改动令牌后需要
node tools/verify.mjs          # 静态检查，退出码 0
node tools/serve.mjs 4321      # 启动本地静态服务器
```

启动服务器后在浏览器打开 `http://127.0.0.1:4321/` 逐页人工验收：1440×900 与 390×844 视口下的布局与溢出；键盘 Tab 顺序、Esc 关闭浮层并归还焦点、减弱动效；控制台无错误、无 404。仓库不附带浏览器自动化脚本；如保存验收截图，不要提交草稿。

验收报告必须写清：分支与提交、构建/类型检查/测试命令与退出码、真实截图路径与视口、交互测试结果、未验证项与原因。
