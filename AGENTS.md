# AGENTS.md · DNDL 4.0 执行规则

适用范围：本仓库根目录，以及任何声明采用 DNDL 4.0 的产品。旧版规则在 `archive/dndl-3.0/`，不再生效；终末地方向的草稿已作废。

## 先读什么

1. `SPEC.md`：数值、组件、构图、文案与验收规则。
2. `SKILL.md`：接入步骤、硬规则与常见错误。
3. `components.html`、`template-*.html`：复制真实结构，不凭记忆重写。
4. `tokens.css`：只消费语义 Token。
5. 目标项目的真实功能、数据、既有测试与约束。

## 硬规则

- 视觉只以《明日方舟》本体界面语言为基准（PRTS Design > ak-ui > zhou-flavor-design > arknights-ui）。不引入终末地、Metro、Fluent、Material 或多主题融合。
- 默认直角，圆角为 0；没有切角、斜切按钮或斜带。阴影为 `none`；不使用模糊、发光、毛玻璃或渐变。
- 黄色只作填充与状态；红色只给删除与错误；纸面主按钮用 `--dndl-primary`，小号强调文字用 `--dndl-link`。
- 页面 CSS 不写十六进制颜色；间距只用 4 的倍数令牌；中文不小于 12px；不写 `!important`。
- 页面使用 `--dndl-*` Token 与自有前缀类，不修改固定层数值，不 fork 组件改外观。
- 一个视图只保留一个主操作；按钮文字用动词；图标按钮必须有 `aria-label`。
- 状态不能只靠颜色；焦点可见；Dialog、抽屉与菜单 Esc 关闭并归还焦点；支持 `prefers-reduced-motion`。
- 展示真实信息；演示或静态数据明确标注；不编造状态、统计与更新时间。
- 文案自然、准确、简短：删除空泛宣传词、无信息副标题、装饰性英文与编号。不把游戏术语写进产品。
- 不复制游戏素材、官方商标、官方字体或非商业许可项目（如 endfield-ui-skill）的代码与模板。
- 不因视觉改造改动业务逻辑、数据、权限、API 兼容性、测试断言或 Git 历史。已排除项目（天童爱丽丝生日会、Mizuki 博客）不得修改。

## 修改本仓库

- `tokens.css` 管数值，`dndl.css` 管实现，`SPEC.md` 管规则；数值变化三处同步，并更新 `CHANGELOG.md` 与导出文件。
- 新增或删除令牌后运行 `node tools/export-tokens.mjs` 重新生成 `tokens.json`、Qt 与 Unity 导出，再运行 `node tools/verify.mjs`。
- 新组件必须同时加入 `components.html` 与 `SPEC.md` 第 8 节，并重新截图。
- 不引入框架、CDN、跟踪脚本或网络数据；示例只用本地静态资源。
- 不提交截图草稿、浏览器 profile 或临时文件；`assets/screenshots/` 只保留文档实际引用的当前构建截图。
- 更新截图后实际查看，再提交。

## 交付前检查

- [ ] 1440×900 与 390×844 无横向溢出、无内容裁切（可滚动代码块与表格容器除外）。
- [ ] 字体加载成功；控制台无错误；无 404。
- [ ] 无圆角、无切角、无渐变、无发光、无模糊阴影；页面 CSS 无十六进制颜色。
- [ ] 键盘走查通过；浮层 Esc 关闭并归还焦点；减弱动效下无位移动画。
- [ ] 文案逐条清理；演示数据标注；截图已更新并查看。
- [ ] `node tools/verify.mjs` 与 `F:/dev/tools/interact.mjs` 通过。
