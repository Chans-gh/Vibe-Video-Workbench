# ADR 0001｜离线构建与 P4 开工审阅（候选冻结）

> **2026-12-11｜所有者正式批准 P4 开工；T01 内容契约通过**：所有者确认 ADR 0001 与 P4 实施计划，Mac 物理断网验收延至 T07，保留最终离线交付硬门槛。T00 开工门槛按此明确调整后关闭（非全部产品验收）。T01 实际代码提交 `61806c09fb767a1d099936c2287363ff5fea513e`，本地 6 项指定测试先红后绿，GitHub [Run #48699848131](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48699848131) success：锁定依赖安装、6项内容测试、内容 TS 编译校验、原探针 6 项逻辑、完整生产构建及静态审计、5 项白名单（正常与优化模式）、npm audit 当次0漏洞。62个原始单元索引、2完整+1部分切片配置、S01/S02，当前全部 not-built；正式界面与实验未实现，V01–V11 未执行。下一项 T02；T03–T07 未开始。详见 [T01 执行记录](../T01_EXECUTION_2026-12-11.md)。Pages 仍为 T00 探针；本次未发布。v0.2.3 清单/交接包仍对应历史快照 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2`，不冒充当前文件树。

> **2026-12-11 线上预览里程碑**：所有者明确接受研发仓库公开；实查 visibility=public。2026-12-10 两次 Pages 发布 [48571884642](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571884642)、[48571905752](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571905752) 均在 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2` 完成 build-and-http、file-url、deploy 三个 job，部署日志输出 https://chans-gh.github.io/Vibe-Video-Workbench/；2026-12-11 所有者报告测试页可打开。仅确认部署与用户访问，不声称 HTTPS 全交互验收或 Mac 物理断网通过；本轮独立网页读取工具未能访问。日常体验以 Pages 为主，最终离线要求不变，发布仅允许审核产物、默认 publish=false；公开仓库的源码与历史不再具有私密性，禁止提交凭据、真实用户数据、未准入媒体。T00 仍待 Mac 实机及最终技术契约/实施计划确认，T01–T07 未开始，V01–V11 未执行。v0.2.3 BASELINE_MANIFEST.json 对应历史快照 175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2，后续文档变化不冒充已验证新快照。

日期：2026-12-10。状态：CI 技术验证通过；目标 Mac 实机、所有者确认及最终冻结待完成。依据 D01–D10、SPEC/PLAN v0.2、P4_SLICE_DESIGN、P4_IMPLEMENTATION_PLAN、T00_CI_2026-12-10。此 ADR 不改需求、不启动 T01。

## 1. 技术选择及实测边界
推荐保留方案 B：React 19.2.0 / React DOM 19.2.0、TypeScript 5.8.3、esbuild 0.25.5、React 类型 19.0.0；Node 22.16.0、Python 3.12、Playwright 1.57.0、Chromium 143.0.7499.4、Ubuntu 24.04 是已验证 CI 组合。锁文件 33 个非根包（32 MIT、1 Apache-2.0），运行时 React、React DOM、scheduler 0.27.0 的 MIT 原文齐备。首轮和第三轮 lockfile 逐字节相同，第三轮 npm audit 0（当次结果，不承诺未来无漏洞）。开发依赖许可元数据已检查，若再分发开发依赖需补充其许可原文。生产新增依赖须重新审计。

方案 A 的历史原生探针有 22 项、后续独立适配器 9 项逻辑证据，file:// 曾被执行环境管理策略阻断；不是原生方案功能失败。B 已在真实 Chromium CI 的 HTTP 与 file:// 通过同一组基本交互，未做同机性能或完整产品对比。保留 A 为退路，不引入旧 React、网络服务或放宽浏览器策略。第三轮通过 SHA 8f8fd911436962853a4051e33e9e0ddb3176bd4e，后续文档提交不冒充已测试 SHA。

## 2. 构建契约（建议冻结）
- 源码、研究底本与交付目录分离；npm ci，完整 typecheck、逻辑/契约测试、build:offline、audit、真实浏览器 E2E、package:offline；末项在 T07 实现。经典 IIFE 单入口、本地 CSS/资源、编译期聚合数据；禁止运行时必需 fetch、动态模块、外部字体/CDN。静态审计与浏览器网络证据均需保留。
- React 仅负责外壳/状态视图与挂载清理；实验适配器独立宿主、实例 update/resize/dispose，领域与内容不依赖 React/DOM，持久化异步端口保留未来服务端优先。任务文件显式导入导出为可靠恢复路径；不承诺缓存、自动写盘或真实后端。
- 生产测试沿用 Node 内置 runner；E2E 建议统一使用已实测的 Python Playwright 1.57.0（P4 草案的 *.spec.ts 是待映射名称，不自动引入另一套 Playwright 工具链）。固定工具、完整安装许可和 CI action SHA 策略在最终冻结记录；当前 action 标签未全部固定 SHA。

## 3. P4 实施审阅
T01 内容与稳定 ID/来源/可用性；T02 共享教学入口与导航；T03 独立场景/上下文与适配器；T04 两完整非媒体单元及部分画幅；T05 采纳/草稿/确认与 Brief；T06 JSON/MD 与错误原子拒绝；T07 真实离线包与 V01–V11。依赖顺序保持 T00→T01→T02/T03→T04→T05→T06→T07。T02 与 T03 仅在 T01 契约稳定后可并行。原 T01–T07 先红后绿、全量回归、逐任务提交不变。

审阅结论：范围与 D10、D08 相符；不能用 62 个候选目录项冒充已建内容，不能把技术视频当课程案例。状态边界继续区分教学基准、独立学习/任务实验、选择、草稿、确认项。S02 文案、具体视口/参数边界、可选实验快照默认不勾选、单活动任务、附件仅描述/重选等是原设计候选，需最终确认而非新已批准决策。T05 禁止 strength 属性或空维度；T06 必须验证归属、版本、重复 ID、无效 URL 与错误不覆盖；T07 必须测试复制失败回退。详细设计/计划经此一致性审阅，但尚非所有者正式批准。

## 4. 剩余门槛
目标 Mac 断开全部网络、中文空格目录双击同一 dist，记录 macOS/浏览器版本、file URL、A40/B70、卸载重挂、JSON 导出重开/错误文件、视频、网络/控制台截图。CI offline context 不能替代物理断网。公开 Pages 要求确认技术夹具再分发权、账户配置及所有者发布许可，仍保持 publish=false；真实 HTTPS 另行验收。T00 尚未关闭，V01–V11 未执行，T01–T07 未开始。完整阶段包是私有研发快照，严禁上传 Pages。
