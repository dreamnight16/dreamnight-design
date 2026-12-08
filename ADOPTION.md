# Adopting DNDL 2.0

DNDL 是框架无关的：一份 CSS、一份原生 JS、一份 tokens.json。没有构建依赖，没有运行时框架锁定。

## 15 分钟接入

### 1. 复制核心

```
css/dndl.css
js/dndl.js
tokens.json
```

在页面中引用：

```html
<link rel="stylesheet" href="/dndl/css/dndl.css">
<script src="/dndl/js/dndl.js"></script>
```

`DNDL.init()` 会处理 reveal、camera、stagger。页面用 `data-product` 选择参考配色；不写则用默认配色。`data-theme` 不是本仓库的开关——自定义品牌请覆盖 `--sys-*` 角色。

### 1.1 Token 同步

`tokens.json` 是 CSS 自定义属性的唯一来源。`css/dndl.css` 中 `@tokens` 标记块由脚本生成，不要手改；改完 token 后运行：

```bash
npm run build   # 重新生成 CSS 里的 token 块
npm run check   # 校验块是否过期、映射变量是否在块外重复声明
```

### 2. 先写对象，不先画卡片

对每个页面填一张对象表：

| 项 | 内容 |
| --- | --- |
| OBJECT | 这个页面真正操作的对象是什么 |
| PROPERTY | 哪些属性决定密度、列、详情顺序 |
| RELATION | 它和哪些对象/容器/时间发生关系 |
| ACTION | 用户能对它做什么（不超过 4 个主动作） |
| SPACE | 它在哪一层展开，关闭回到哪里 |

如果对象表写不出来，先不要做组件。

### 3. 选择表达强度

在根节点设置：

```html
<body data-product="your-product">
```

通过系统角色覆盖品牌：

```css
:root{
  --sys-primary: var(--ref-blue);
  --sys-secondary: var(--ref-coral);
  --sys-surface: var(--ref-paper);
  --sys-bg: var(--ref-cream);
}
```

不要把 `--ref-*` 直接写进组件。组件只引用 `--sys-*`，以及自身局部的决策变量（例如 `.d-btn` 的 `--btn-bg`）。

### 4. 接空间与运动

```html
<section class="cam" data-cam="1" style="--d:.62">
  ...
</section>
```

`--d` 是视差强度；相机由指针和滚动驱动。展开用 `grid-template-rows: 0fr → 1fr` 或 `DNDL.motion.enter(el)`；关闭必须回到原对象。

## 验收清单

- [ ] 去掉角色、插画、背景后，界面仍有辨识度。
- [ ] 按钮、输入、列表、详情共享同一套边线、圆角、偏移影和状态。
- [ ] 每个页面有且只有一个主体；不是同一模板换内容。
- [ ] 点击位置就是展开位置；关闭回到原对象。
- [ ] 动画可中断；减少动效下内容仍可读。
- [ ] 键盘可到达所有控件；焦点可见。
- [ ] 390 宽度无水平溢出。
- [ ] 没有渐变、颗粒、玻璃卡片堆叠作为主要材质。
- [ ] 没有为了“萌二”添加吉祥物或装饰贴纸。

## 常见错误

1. **先做卡片再填内容** — 对象链会断，最后只剩模板。
2. **把所有颜色都灰掉** — DNDL 允许产品有自己的品牌色，但状态色必须保留语义。
3. **把展开做成弹窗** — 破坏原位返回和邻项退让。
4. **给每个控件单独设计** — 语法消失，只剩局部装饰。
5. **把 2.5D 说成 3D** — 当前版本只承诺每页视差与层序，不承诺跨页 3D。

## 文件

- `css/dndl.css` — 核心 token、组件、相机、动效。
- `js/dndl.js` — reveal、camera、motion、toast、copy。
- `tokens.json` — 自定义属性唯一来源：参考 / 系统 / 产品 / 组件决策 / 运动 / 表达轴，含 CSS 映射。
- `scripts/build-tokens.mjs` — 生成并校验 CSS token 块。
- `examples/token-gallery.html` — 运行时读取 tokens.json 的消费者示例。
- `LANGUAGE.md` — 语言规则。
- `language/` — 可操作的语言规格页。
