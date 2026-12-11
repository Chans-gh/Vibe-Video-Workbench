# T00 研发工程准备与验收记录 v0.2

> **2026-12-11｜所有者正式批准 P4 开工；T01 内容契约通过**：所有者确认 ADR 0001 与 P4 实施计划，Mac 物理断网验收延至 T07，保留最终离线交付硬门槛。T00 开工门槛按此明确调整后关闭（非全部产品验收）。T01 实际代码提交 `61806c09fb767a1d099936c2287363ff5fea513e`，本地 6 项指定测试先红后绿，GitHub [Run #48699848131](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48699848131) success：锁定依赖安装、6项内容测试、内容 TS 编译校验、原探针 6 项逻辑、完整生产构建及静态审计、5 项白名单（正常与优化模式）、npm audit 当次0漏洞。62个原始单元索引、2完整+1部分切片配置、S01/S02，当前全部 not-built；正式界面与实验未实现，V01–V11 未执行。下一项 T02；T03–T07 未开始。详见 [T01 执行记录](T01_EXECUTION_2026-12-11.md)。Pages 仍为 T00 探针；本次未发布。v0.2.3 清单/交接包仍对应历史快照 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2`，不冒充当前文件树。

> **2026-12-11 线上预览里程碑**：所有者明确接受研发仓库公开；实查 visibility=public。2026-12-10 两次 Pages 发布 [48571884642](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571884642)、[48571905752](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571905752) 均在 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2` 完成 build-and-http、file-url、deploy 三个 job，部署日志输出 https://chans-gh.github.io/Vibe-Video-Workbench/；2026-12-11 所有者报告测试页可打开。仅确认部署与用户访问，不声称 HTTPS 全交互验收或 Mac 物理断网通过；本轮独立网页读取工具未能访问。日常体验以 Pages 为主，最终离线要求不变，发布仅允许审核产物、默认 publish=false；公开仓库的源码与历史不再具有私密性，禁止提交凭据、真实用户数据、未准入媒体。T00 仍待 Mac 实机及最终技术契约/实施计划确认，T01–T07 未开始，V01–V11 未执行。v0.2.3 BASELINE_MANIFEST.json 对应历史快照 175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2，后续文档变化不冒充已验证新快照。

> **2026-12-10 最新 CI 里程碑（覆盖以下历史阻塞描述）**：私有 main 已推送完整 v0.2.2 历史；第三轮 [Actions #48532738782](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48532738782) 在 `8f8fd911436962853a4051e33e9e0ddb3176bd4e` 上成功，build-and-http / file-url 均通过，deploy 按计划跳过。npm ci、类型检查、6项逻辑、生产构建、静态审计、5项发布白名单及真实 HTTP/file:// Chromium 测试通过；npm audit 当次0漏洞。目标 Mac 物理断网实机、最终技术契约/设计计划审阅、公开产物许可/所有者确认及 Pages HTTPS 验证待完成。T00 部分完成，P4 V01–V11 仍未执行，T01–T07 未启动。详见 [T00 CI 三轮执行记录](T00_CI_2026-12-10.md)。旧版 BASELINE_MANIFEST.json 仅对应 v0.2.2 历史快照，不是当前 main 清单；阶段完整包尚待生成。

> **v0.2.2 本轮实际执行（2026-12-10）**：完整交接包及两笔 Git 历史已核验；GitHub 连接器确认 private/main、push/admin=true、size=0、branches=[]、Actions 0 次。Git CLI 与 npm DNS 失败，完整依赖/构建/类型检查受阻；独立 Chromium file:// 环境诊断仍受管理策略阻断。6项逻辑、5项白名单（正常与优化模式）通过，已修复优化模式绕过白名单缺陷。未推送、未执行远端 CI 或部署，T00 未通过，T01–T07 未启动。最新事实与详细审阅见 [T00_EXECUTION_2026-12-10](T00_EXECUTION_2026-12-10.md)。以下旧状态保留为历史。


> v0.2.1 补充：GitHub Pages 作为受控线上体验验证；本地 v0.2 已有首次提交，远端仍空。新增手动 CI（默认不发布）及 HTTP 子路径验证，独立 file:// 验收和原开工门槛不变。见 [T00_ONLINE_PREVIEW](T00_ONLINE_PREVIEW.md)。本轮未通过 React 构建、线上部署或产品验收。

基线：P4 Preparation v0.1，D01–D10 已确认。D10 锁定 U06-05/U06-07 完整非媒体实验、U11-01 部分画幅验证。工程准备不等于授权修改远程仓库或正式开发。

## 仓库确认增量（2026-12-10）
2026-12-10：所有者报告仓库已创建；GitHub 连接实查 `Chans-gh/Vibe-Video-Workbench`，owner=Chans-gh，visibility=private，default_branch=main，permissions.push/admin=true，size=0；读取 main/README.md 返回 404 “This repository is empty.”。地址、可见性、权限核验完成；首次提交尚未执行，未声称 main ref 已存在。 技术门槛未改变。初始包未包含生产源码，未向远程写入。

## 实际证据
| 项目 | 当前结果 |
|---|---|
| Node/npm/TS | v22.16.0 / 10.9.2 / 5.8.3 |
| 浏览器/自动化 | Chromium 144.0.7559.96 / Python Playwright 1.57.0 |
| GitHub 查询 | 2026-12-10 核验 private/main/push=true；读取 README 返回空仓库。无远程写入。 |
| npm | npm view react@19.2.0 version --fetch-retries=0 --fetch-timeout=5000：EAI_AGAIN |
| 原生探针 | 历史 ZIP 解压到中文空格目录，Chromium offline=True file URL 导航返回 ERR_BLOCKED_BY_ADMINISTRATOR，DOM 未执行 |
| 新探针 | TSX/TS transpileModule 无语法诊断；node --check 两构建脚本成功，Python 验收脚本 py_compile 成功 |
| 独立逻辑 | NODE_PATH=$(npm root -g) node --test tests/logic.test.mjs，6通过0失败，详见 probe/evidence/logic-tests.log |
| React 类型检查 | npm run typecheck 退出2，React/React DOM 类型缺失，非完整 typecheck |
| React 构建 | npm run build:offline 退出1，esbuild 未安装；无 dist，无 lockfile，无浏览器通过证据 |
| 实际文件与视频 | 未执行新探针浏览器测试；下载、导入、播放、双实例 DOM/卸载、网络检查尚未验收 |

源数据 SHA256 66cfb275fe259a488d79df2f5f445f65acd674d48fc1df9481b733ff59129096 与 P1 固定源一致。fixture.mp4 SHA256 a84338b91fac5bff3b4c04509a563456757b90bd0d002c8dc434a1d997fe4db9，复用原 P2 ZIP，非教学媒体。未修改安全策略，不使用旧 React、HTTP 替代或把逻辑测试计为产品验收。

## 工程候选
React 19.2.0、React DOM 19.2.0、TypeScript 5.8.3、esbuild 0.25.5 及 React 类型 19.0.0，仅为探针精确直接依赖版本；未验证可安装性或安全审计，不是正式版本选择。正常网络下生成 lockfile，审计直接与传递依赖及许可后再决定正式固定版本。经典 IIFE 单入口、编译期文本资源、本地 CSS 与视频；运行时不依赖动态 import 或 fetch 读取课程。构建器元数据与真实网络日志共同验收，静态检查不证明运行时无网络。

## 工程规范（候选）
- 独立仓库 `Chans-gh/Vibe-Video-Workbench`（已核验私有属性和写权限），源课程仓库只读。由授权的执行者创建/关联，默认不向源仓库提交。源码与用户交付 ZIP 分离，不提交 node_modules、测试临时文件及未准入媒体；许可、来源及 lockfile 随源码版本管理。
- 目录沿用 P4_IMPLEMENTATION_PLAN：src/app、content、experiments、domain、persistence、ui；tests、scripts、docs。领域模块不依赖 DOM/React/存储实现。每次实验实例独立宿主与生命周期，适配器只更新自己的节点。当前不建后端；异步存储接口保留未来服务端权威数据源。
- 建议统一 npm run typecheck / test / build:offline / audit / test:e2e / package:offline（最后一项为生产计划，探针不实现）。先失败测试再实现，单任务回归与审阅后提交；不能执行即 blocked。
- CI 建议在可联网构建机按 lockfile 安装、类型检查、单测、构建、资源与许可扫描；目标桌面真实断网双击另行验收，不能用 CI 的 HTTP 预览替代。版本、安全和浏览器支持矩阵须 T00 通过后确定。

## 开工门槛
1. 独立仓库地址、可见性、写权限已核验；首次基线提交与目标桌面 OS/浏览器确认待完成。
2. 依赖安装、生成 lockfile、审计安全/许可，完整类型检查、构建与静态审计通过。
3. 自动浏览器脚本在真实 file URL 执行通过；目标桌面物理断网、中文空格路径双击、双实例、文件往返、视频技术夹具播放、网络及错误证据；复制权限不足的回退验证在正式产品另测（本探针不含复制功能）。
4. 对照原生方案、冻结技术版本与构建契约，审阅 P4 详细设计及实施计划后启动 T01。当前 V01 及其他 P4 用例仍未通过；P1 媒体实体暂缓状态不变。

## 执行说明
正常开发机执行 probe/README.md。归档实际 lockfile、构建记录、截图和验收日志；若不通过保留错误并修正探针，不静默变更安全设置或技术方向。没有启动 T01–T07。
