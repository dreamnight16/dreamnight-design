# DNDL Archive Manifest

生成时间：2026-12-08（Asia/Shanghai）
工作目录：`F:/项目/设计规范`

## 目录清单

| 目录 | 文件数 | 体积 | 纳入 Git |
| --- | ---: | ---: | --- |
| `archive/dndl-1.0` | 16 | 0.1 MB | 是 |
| `archive/dndl-2.0/release` | 279 | 27.9 MB | 是 |
| `archive/dndl-2.0/docs` | 6 | 0.1 MB | 是 |
| `archive/dndl-2.0/experiments` | 2238 | 542.9 MB | 否（清单与哈希保留） |
| 合计 | 2539 | 570.9 MB | — |

## 未归档的运行期目录

以下目录由旧的 headless Edge 进程占用，属于浏览器缓存/临时探针，不是设计成果，已从根目录移出或保留原处并写入 `.gitignore`：

| 路径 | 内容 | 处理 |
| --- | --- | --- |
| `DNDL2-精修/` | `audit/edge-profile`（761.8 MB 浏览器 profile） | 运行期缓存，留在原处，不纳入 Git |
| `DNDL2-R3/` | `tools/probe-out.txt`（5.7 KB 探针输出） | 运行期输出，不纳入 Git |
| `.runtime-browser-profile/` | 本地截图浏览器 profile | 运行期缓存，不纳入 Git |

这些目录可以在相关 Edge 进程退出后删除；删除不影响归档内容。

## DNDL 1.0 哈希（SHA-256）

| 文件 | SHA-256 |
| --- | --- |
| DESIGN.md | `BAF2F712F473736A4816CB853EEE128264CA4629D8399E40954E362ED7784D19` |
| tokens.css | `F3E219DEB42256540B88C0D8C47B3C50CC7AC1DA24C96893048451A9F1E4AAE7` |
| materials.css | `0821EE0722050133F1919758256893FA5472035131D99BD8A5D358A157FB76E7` |
| motion.css | `45D5847CFB12F6F060113327A81DC38E32982298F32000F80EA7DAFA5EE8D4CE` |
| AGENTS.md | `AA006AE934420A8B708F49F2669EAA4A3AAEBCF18A9ECA7A245B780C2779D600` |
| README.md | `2F11B67BB92F2CB73F8DFA539C067E25CB2FEA2005A5B6F7A69DF54F61EC83A1` |

## DNDL 2.0 发布哈希（SHA-256）

| 文件 | SHA-256 |
| --- | --- |
| index.html | `F1C074FEB288C2662560F08CECA3ADFFCE438416EFAD1E4437C85F9E6BEDB919` |
| tokens.json | `0DC82BBFA23FE7B739CBA4A58B2CA5D1B33A8BD676C5B9E2106B66493D6117CD` |
| README.md | `1424A482F130BF778710AE7765FA117F758D2A2B58CFEE02D3083EEA781206BE` |
| RELEASE.json | `C42CFF9FAC8B297882B536472AE96B11B5564F1798AF0319B2C2920448CCEC76` |
| site/css/dndl.css | `F9E7ED8C7C31DBB4C80E17EDCD2739A06804229A36C30646983FACD09B47FA07` |
| site/js/dndl.js | `51476970F9CF3E1C0A86E32C39C3A8FCC9910CAE8BD24E26C20C5FF807756D9E` |

## 可复用技术资产

| 资产 | 路径 | 用途 |
| --- | --- | --- |
| 视差控制器（MIT，ak-ui） | `experiments/DNDL2-R2/upstream/ak-ui/src/js/dashboard-depth.mjs` | 3.0 空间模块的参考实现 |
| CDP 截图客户端 | `experiments/DNDL2-R2/tools/cdp.mjs` | 本地真实浏览器截图与交互测试 |
| 字体源文件 | `experiments/DNDL2-精修/site/assets/fonts-src/` | Oswald / IBM Plex Mono 子集化输入 |
| 2.0 字体子集 | `experiments/DNDL2-精修/site/assets/fonts/` | 参考，不直接作为 3.0 字体身份 |

## 恢复与运行

1. 归档目录不是运行入口。3.0 的入口是仓库根目录的 `index.html` 与 `SPEC.html`。
2. 2.0 站点是静态页面，可直接用任意静态服务器打开 `release/DNDL2.0/index.html`。
3. 实验目录包含旧依赖与构建脚本，不保证在当前环境可运行；仅作技术资料。
