# DNDL 2.0 归档说明

DNDL 2.0 没有被删除，也没有被覆盖。它作为**实验性设计语言研究成果**完整保留，供追溯与提取，不再作为默认生产语言。

## 位置

| 路径 | 内容 |
| --- | --- |
| `archive/dndl-2.0/release/DNDL2.0/` | 2.0 正式发布站与文档（23.7 MB） |
| `archive/dndl-2.0/release/dndl-2.0.0-package/` | 可分发包（4.2 MB） |
| `archive/dndl-2.0/experiments/` | R2–R5、lab、视觉实验、精修等研发过程（约 570 MB） |
| `archive/dndl-2.0/docs/` | 需求基线、设计追溯、艺术指导、原型决策、CHANGELOG、回归记录 |
| `archive/dndl-1.0/` | 从 GitHub tag v1.1.0 恢复的 1.0 源码（16 个文件） |
| `archive/README.md` | 归档总说明与 SHA-256 清单 |

## Git

- 根仓库首次提交：`f3f80a4`，提交信息 `chore: freeze DNDL 2.0 and recover DNDL 1.0 source`，305 个文件。
- 标签：`dndl-2.0-final`。
- 历史未被重写；没有强制推送；没有远程推送。
- 运行时的浏览器 profile 与缓存不进入 Git，已在 `.gitignore` 排除。

## 2.0 的定位

2.0 证明了“信息作为界面”的方向，也暴露了问题：抽象设计原则难以稳定执行，跨项目视觉差异过大，迁移成本高。3.0 因此回到 1.0 的轻量基础，只从 2.0 提取经过验证的独立能力。

## 如何查看

2.0 发布站是静态站点，直接打开：

```text
archive/dndl-2.0/release/DNDL2.0/index.html
```

研究副本中的 ak-ui 与 QIANSI 带有各自的 MIT LICENSE，不参与 3.0 构建。

## 不要做什么

- 不要把 2.0 的 motif、场景系统、文学化命名带回 3.0 默认实现。
- 不要把 2.0 文档作为新页面的执行依据。
- 不要删除归档来“清理仓库”；它是设计决策的证据。
