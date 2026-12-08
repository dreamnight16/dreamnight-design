# STATUS / DNDL 2.0.0

状态：**已发布 2.0.0（2026-12-05）**。

## 已发布

- 核心语言：Information as Interface；对象 → 属性 → 关系 → 动作 → 空间。
- LANGUAGE 规格页：token 三层、运动曲线、表达强度、采用指南。
- SYSTEM 对象实验室：TRACK / SELECTION / RUN / WORK，切换、原位展开、Esc 返回、实时读回。
- 四个可运行产品：SIGNAL、BUGSHOT、FIELD LAB、DREAM。
- 六种形状母题：SPARK / PETAL / ORBIT / BUBBLE / BEAT / KANA。
- 运动层：`DNDL.motion` + M3 Expressive Web 回退曲线；Signal 展开/合拢、播放轨道、封面飞行；Lab/Dream 行高展开。
- 出版物：`tokens.json`、`package.json`、`LANGUAGE.md`、`ADOPTION.md`、`CHANGELOG.md`、`LANGUAGE` / `SYSTEM` 页。
- 审计：`audit/final-r52.json`、`audit/info-r5.json`、`audit/motion2.json`；1440 与 390 无水平溢出。

## 已知边界

- 跨页连续镜头未统一；每页独立 2.5D 相机。
- 真实 3D 透视未做。
- 共享元素只在 SIGNAL 验证；Lab/Dream/Shot 未接共享元素转场。
- 邻项退让只在 SIGNAL 列表/节目单验证。
- Safari / Firefox / 真机读屏 / 触摸 / 低端 GPU / 长页性能未测。
- Dela 字体未子集化（2.4MB）。
- 组件 API 未冻结；尚未工程化为对象 registry 或 transition API。

## 发布后下一步

1. 把 2.5D 相机升级为跨页连续镜头，并补共享元素与邻项退让的通用 API。
2. 子集化 Dela，补 Safari/Firefox/读屏/触摸/GPU 回归。
3. 冻结组件 API，输出可安装包与版本化文档。
4. 用 DNDL 2.0 重构 DNDL 1.0 的正式站点，而不是继续改本仓库的规格页。
