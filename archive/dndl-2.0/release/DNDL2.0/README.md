# DNDL 2.0.0

**Information as Interface.** 一套可迁移的通用产品设计语言：对象先于组件，语法先于页面。

DNDL 2.0.0 不是一张首页，也不是四套皮肤。它由四个可运行产品和一份可操作的语言规格共同验证。

## 入口

- 总入口：http://127.0.0.1:4187/DNDL2.0/
- LANGUAGE / 语言规格：http://127.0.0.1:4187/DNDL2.0/site/language/
- SYSTEM / 对象实验室：http://127.0.0.1:4187/DNDL2.0/site/system/
- SIGNAL：http://127.0.0.1:4187/DNDL2.0/site/apps/signal/
- BUGSHOT：http://127.0.0.1:4187/DNDL2.0/site/apps/shot/
- FIELD LAB：http://127.0.0.1:4187/DNDL2.0/site/apps/lab/
- DREAM：http://127.0.0.1:4187/DNDL2.0/site/apps/dream/

静态服务器根目录 `F:/项目/设计规范`，端口 4187；不要用 `file://` 打开。

## 核心链

```
OBJECT → PROPERTY → RELATION → ACTION → SPACE
```

先确定信息对象、属性、关系与动作，再决定形状、颜色、运动与空间。组件是结果，不是起点。

## 交付面

| 入口 | 任务 | 构图主体 |
| --- | --- | --- |
| LANGUAGE | 语言规格、token 三层、运动曲线、表达强度、采用指南 | 巨字 + 章节索引 + 活规格 |
| SYSTEM | 信息对象实验室 + 八层规格 + 六母题 | TRACK / SELECTION / RUN / WORK |
| SIGNAL | 音乐浏览、筛选、原位歌词、WebAudio、同人节目单 | 奶油搁板 + 色带 + 固定底部播放器 |
| BUGSHOT | 截图标注、撤销/重做、PNG 导出 | 工具轨 + 画框 + 检查器 + 历史 |
| FIELD LAB | 18 条实验记录、指标、曲线、条件 | 巨字 + KPI + 曲线 + 条件 + 表格 |
| DREAM | 个人作品与企划、轨道、行内记录 | 海报首屏 + 拱形轨道 + 作品台账 |

## 共享语法

- 字体角色：Dela（主体）/ M PLUS Rounded（控件与数字）/ Zen Maru（日文与情绪）/ Noto（阅读）/ Plex Mono（证据）。
- 形状角色：切角、块、芯片、板、带、拱、胶囊、花瓣、叶、气泡。
- 颜色角色：品牌 / 功能 / 内容；状态有颜色，正文没有。
- 材质：实色厚板、1–1.5px 边线、硬偏移、层序；没有渐变、颗粒、玻璃堆叠。
- 空间：每页 2.5D 相机 + 对象层序；Signal 完整验证原位展开、邻项退让、字形飞行。
- 运动：M3 Expressive Web 回退曲线，spatial 350/500/650ms，effects 150/200ms；展开从点击位长出，关闭沿原路返回。
- 萌二与亚文化：六种形状母题（SPARK / PETAL / ORBIT / BUBBLE / BEAT / KANA）+ 暖色 + 圆体日文 + 真实同人节目结构；不依赖角色立绘或吉祥物。

## 发布内容

- `site/css/dndl.css` — 核心 token、组件、相机、运动层。
- `site/js/dndl.js` — reveal、camera、motion、toast、copy。
- `site/language/` — 可操作语言规格。
- `site/system/` — 对象实验室与八层规格。
- `site/apps/` — 四个可运行产品。
- `tokens.json` — 参考 / 系统 / 组件 / 运动 / 表达轴。
- `LANGUAGE.md` — 语言规则。
- `ADOPTION.md` — 15 分钟接入与验收清单。
- `CHANGELOG.md` — 2.0.0 变更。
- `INFORMATION-AS-INTERFACE.md` — 哲学与方法。
- `ART-DIRECTION.md` / `CROSS-PRODUCT.md` / `REGRESSION.md` — 艺术指导、对照验证、回归。

## 运行与审计

```
# 静态服务器（工作区根）
python -m http.server 4187

# 四产品 + SYSTEM + 入口 + 移动端
node DNDL2.0/tools/audit-release-apps.mjs

# 信息对象实验室
node DNDL2.0/tools/audit-release-info.mjs

# 动画与展开/合拢
node DNDL2.0/tools/probe-motion2.mjs

# 入口与语言页
node DNDL2.0/tools/audit-release-entry-language.mjs
```

## 边界

- 当前是每页 2.5D，不是跨页连续 3D。
- 共享元素飞行与邻项退让只在 SIGNAL 完整接线。
- Safari / Firefox / 真机读屏 / 触摸 / 低端 GPU 未完成实测。
- Dela Gothic One 未子集化。
- 组件 API 尚未冻结；本版本交付的是语言、核心 CSS/JS、四个产品与规格页。

## 版本

- 2.0.0 — 2026-12-05 — 首个正式版本。
- R2 / R3 / R4 / R5 候选保留在各自目录；DNDL 1.0 未改动。
