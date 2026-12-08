# DNDL 归档 / Archive

本目录保存 DreamNight Design Language 的历史成果。正式执行规范在仓库根目录（`SPEC.html`、`AGENTS.md` 与 `docs/`），不要从本目录读取现行设计规则。

## 状态

| 版本 | 状态 | 位置 | 说明 |
| --- | --- | --- | --- |
| DNDL 1.0 / 1.1.0 | 已恢复源码 | `dndl-1.0/` | 从 GitHub tag `v1.1.0`（commit `3d0658e6`）恢复的 16 个文件，作为 3.0 的思想与工程基础 |
| DNDL 2.0.0 | 冻结 | `dndl-2.0/` | 2026-12-05 发布。定位为实验性设计语言研究，不再作为默认生产设计语言 |
| DNDL 3.0 | 正式候选 | 仓库根目录 | 生产级设计语言，当前工作版本 |

## DNDL 2.0 目录

- `release/DNDL2.0/`：已发布的 2.0 站点、文档与资源，按发布状态原样保存（23.7 MB）。
- `release/dndl-2.0.0-package/`：2.0.0 可分发包（4.2 MB）。
- `docs/`：2.0 的需求基线、设计追溯、艺术指导、原型决策、变更记录与回归记录。
- `experiments/`：R2–R5、实验室、视觉实验与精修过程（约 542.9 MB）。这是研究过程，不是生产资源；默认不纳入 Git，清单见 `MANIFEST.md`。

## DNDL 1.0 目录

`dndl-1.0/` 是 1.1.0 tag 的源码快照，包含 `DESIGN.md`、`tokens.css`、`materials.css`、`motion.css`、`AGENTS.md`、示例与测试。它是 3.0 恢复 Content First、Bold Geometry、Typography as Interface、Meaningful Elevation、Selective Acrylic、Spatial Continuity 的直接依据。

## 版本与历史

归档时本工作目录没有 `.git`。2.0 的真实提交历史位于上游 GitHub 仓库 `dreamnight16/dreamnight-design`：

- `v1.0.0` / `v1.1.0`（2026-10-08，commit `3d0658e6`）
- `v2.0.0`（2026-12-06，commit `b978b136`）
- 后续提交：`a2574f26`（tokens.json source）、`72b8eb4a`（Qt/mobile exports）

本仓库在 2026-12-08 初始化本地 Git，仅用于推进 3.0；它不替代、不覆盖上游历史。归档提交打 tag `dndl-2.0-final`，该 tag 是 2.0 冻结的本地引用点。

## 完整性

关键文件的 SHA-256 见 `MANIFEST.md`。2.0 发布文件采用发布时的哈希记录；1.0 文件采用恢复后实测哈希。运行期浏览器 profile 与临时探针输出不属于设计成果，不归档。

## 使用边界

- 2.0 的文档、实验与视觉原型只作为技术资料，不参与 3.0 的主体艺术指导。
- 可以从中提取经过验证的独立工程能力（如视差控制器、媒体叠层、共享元素思路），但必须按 3.0 的 Token、组件与规范重新实现或适配。
- 不要把 2.0 的抽象美学描述、主题生成器或复杂空间引擎直接搬进 3.0。
