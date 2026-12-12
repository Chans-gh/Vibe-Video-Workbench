# P4 首个纵向切片 Implementation Plan

> **2026-12-12｜T05 Creative Brief 工程完成并上线**：承接上一轮实际保留的 t05-brief 五笔提交，核验分支 [48780669779](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48780669779) success 后，将产品源码 `602a709bcf1bc783b31e049b6c2b7a121b51345b` 非强制快进合入 main。main [48951351283](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48951351283) verify/deploy/https 全部 success，实际部署 https://chans-gh.github.io/Vibe-Video-Workbench/ 。13项T05（含原10项指定契约）+24项T01–T04+6项探针+6项白名单=49个独立用例，HTTP/file:///实际HTTPS × T02–T05 × 1280×800/1440×900 共24组通过，每组3个本地或同源请求、0页面异常，npm audit分支当次0漏洞。Task/Selection/Draft/Requirement隔离，用户明确采纳字段（含默认值/组合）、编辑自然语言/全片或局部/参考、确认新增/替换指定相近项/保留、编辑删除要求、基础需求独立Markdown及确认项输出。学习路线可明确选当前任务或新建，当前会话只支持一个活动任务，任务文件切换恢复属T06；参考文件仅描述，不上传或实际附加媒体。尚未确认的草稿、实验值不入输出，不新增strength、不填空维度。两轮早期浏览器定位失败记录保留；未取得上一轮实施前十项原始红灯日志，不冒充先红后绿证据。V02/V06/V07本阶段工程验证通过，真实人类体验、T06文件恢复、T07最终验收与Mac物理断网仍待补。T04人工教学审核仍待补。下一任务T06。详见 [T05实际执行记录](T05_EXECUTION_2026-12-12.md)。历史清单及v0.2.6交接包仅对应旧快照，v0.2.7阶段快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T04 专业实验工程完成、Pages 上线，人工教学复核仍待补**：所有者授权按 P4 T04 实施测试发布。产品源码 `2285b078989499c67b802a6e404112d472ea0192` 非强制快进合入 main；分支 [48770556960](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48770556960)、[48771368060](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771368060)、[48771674973](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771674973) 三轮均 success，后两轮因截图自审改进字体测量、图表标签、竖屏可读性及 Brief 布局；main [48772101014](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101014) verify/deploy/https全部 success，独立T01 [48772101029](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101029) success。24项内容/导航/状态/渲染逻辑+6项探针+6项白名单=36个独立用例，npm audit当次0漏洞。T02/T03/T04 × HTTP/file:///实际HTTPS × 1280×800/1440×900，共18组真实报告，每组3个本地或同源请求、0页面异常；T04六组每组18种场景/画幅/策略组合，共108次实际组合验证。U06-05五色角色、U06-07三文字角色各五参数完整非媒体实验，U11-01仅画幅三比例三适配，均available且覆盖范围标记正确，其余59项not-built。共享renderVisual/validateVisual/getAdoptableFields及适配器，显式迁移/局部和整场景复位、只读基准、实际字形测量；不写入Selection/Draft/Requirement，不带入像素时长平台。无新增媒体/依赖；Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已独立HTTPS通过。V03/V04/V05/V09已通过本阶段工程验证及作者截图自审，人工专业教学审核、跨设备字体/无障碍、完整V01–V11及Mac物理断网仍待最终验收，不冒充人工审核。T05/T06/T07未启动；下一任务T05任务采纳草稿与Brief。详见 [T04实际执行记录](T04_EXECUTION_2026-12-11.md)。历史v0.2.3清单及v0.2.5交接包不覆盖当前main；v0.2.6快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T03 独立实验状态及共享视觉引擎完成并上线**：所有者授权按P4执行、测试、提交和Pages预览。实际产品源码 `292ef617da8e4fa4c6de5ab2adc71ce59f0a958a` 非强制快进合入main；分支 [48760805369](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48760805369) 与 main [48761054588](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48761054588) 均 success，main verify/deploy/https全部通过。7项T03+6项T01+5项T02+6项旧探针+5项旧白名单+1项工作台白名单，共30个独立用例；18项内容/导航/状态逻辑通过，npm audit当次0漏洞。HTTP/file:///真实HTTPS各两个尺寸，T02/T03合计12组浏览器报告均3个本地或同源请求、0页面异常。T03提供S01/S02独立场景/学习与任务上下文、不可变基准、同场景跨焦点保持、局部/全场景复位、显式迁移及过期/不兼容拒绝，SVG mount/update/resize/dispose；三个代表性参数（强调色、标题字号、画幅等比容纳）可实际操作，完整五色、三文字角色五参数、裁切/留边/重排待T04。无实验写入任务；T05/T06未开始，V04/V05仅本阶段部分通过，完整V01–V11及Mac物理断网仍在T07。Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已上线并独立真实HTTPS通过。下一任务T04。详见 [T03实际执行记录](T03_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json及v0.2.4交接包对应历史快照；v0.2.5完整快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T02 正式工作台外壳完成并已上线**：源码 `0a69a73aadca8eead651f853b698aa1b73bc22e7` 已实际合入 main；分支 [48704106036](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704106036) 和 main [48704378505](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704378505) 均 success，main 的 verify/deploy/https 三个 job 均通过。实际 Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 通过 1280×800、1440×900 的 HTTPS 交互回归；同一构建的 HTTP/file:// 两尺寸也通过，全部六组报告各3个同源或本地资源请求、0页面异常。5项T02逻辑、6项T01、6项探针、5项探针白名单及1项工作台白名单（优化模式重复）通过，共23个不同用例。三个知识页实际可查阅（静态示意），62候选索引、模块目录、本地检索、双路线、会话内单任务及按需 Brief 辅助区；0个已开放实验，T03/T04待建设；Brief编辑和持久化待T05/T06，刷新任务丢失有明确提示。T02 通过本任务验收；V02/V09仅已测范围，V01–V11完整产品验收尚未通过，Mac物理断网保留到T07。下一任务 T03。详见 [T02实际执行记录](T02_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json仍为历史快照；新阶段完整快照由独立handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜所有者正式批准 P4 开工；T01 内容契约通过**：所有者确认 ADR 0001 与 P4 实施计划，Mac 物理断网验收延至 T07，保留最终离线交付硬门槛。T00 开工门槛按此明确调整后关闭（非全部产品验收）。T01 实际代码提交 `61806c09fb767a1d099936c2287363ff5fea513e`，本地 6 项指定测试先红后绿，GitHub [Run #48699848131](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48699848131) success：锁定依赖安装、6项内容测试、内容 TS 编译校验、原探针 6 项逻辑、完整生产构建及静态审计、5 项白名单（正常与优化模式）、npm audit 当次0漏洞。62个原始单元索引、2完整+1部分切片配置、S01/S02，当前全部 not-built；正式界面与实验未实现，V01–V11 未执行。下一项 T02；T03–T07 未开始。详见 [T01 执行记录](T01_EXECUTION_2026-12-11.md)。Pages 仍为 T00 探针；本次未发布。v0.2.3 清单/交接包仍对应历史快照 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2`，不冒充当前文件树。

> **2026-12-11 线上预览里程碑**：所有者明确接受研发仓库公开；实查 visibility=public。2026-12-10 两次 Pages 发布 [48571884642](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571884642)、[48571905752](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571905752) 均在 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2` 完成 build-and-http、file-url、deploy 三个 job，部署日志输出 https://chans-gh.github.io/Vibe-Video-Workbench/；2026-12-11 所有者报告测试页可打开。仅确认部署与用户访问，不声称 HTTPS 全交互验收或 Mac 物理断网通过；本轮独立网页读取工具未能访问。日常体验以 Pages 为主，最终离线要求不变，发布仅允许审核产物、默认 publish=false；公开仓库的源码与历史不再具有私密性，禁止提交凭据、真实用户数据、未准入媒体。T00 仍待 Mac 实机及最终技术契约/实施计划确认，T01–T07 未开始，V01–V11 未执行。v0.2.3 BASELINE_MANIFEST.json 对应历史快照 175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2，后续文档变化不冒充已验证新快照。

> **2026-12-10 最新 CI 里程碑（覆盖以下历史阻塞描述）**：私有 main 已推送完整 v0.2.2 历史；第三轮 [Actions #48532738782](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48532738782) 在 `8f8fd911436962853a4051e33e9e0ddb3176bd4e` 上成功，build-and-http / file-url 均通过，deploy 按计划跳过。npm ci、类型检查、6项逻辑、生产构建、静态审计、5项发布白名单及真实 HTTP/file:// Chromium 测试通过；npm audit 当次0漏洞。目标 Mac 物理断网实机、最终技术契约/设计计划审阅、公开产物许可/所有者确认及 Pages HTTPS 验证待完成。T00 部分完成，P4 V01–V11 仍未执行，T01–T07 未启动。详见 [T00 CI 三轮执行记录](T00_CI_2026-12-10.md)。旧版 BASELINE_MANIFEST.json 仅对应 v0.2.2 历史快照，不是当前 main 清单；阶段完整包尚待生成。

> **v0.2.2 本轮实际执行（2026-12-10）**：完整交接包及两笔 Git 历史已核验；GitHub 连接器确认 private/main、push/admin=true、size=0、branches=[]、Actions 0 次。Git CLI 与 npm DNS 失败，完整依赖/构建/类型检查受阻；独立 Chromium file:// 环境诊断仍受管理策略阻断。6项逻辑、5项白名单（正常与优化模式）通过，已修复优化模式绕过白名单缺陷。未推送、未执行远端 CI 或部署，T00 未通过，T01–T07 未启动。最新事实与详细审阅见 [T00_EXECUTION_2026-12-10](T00_EXECUTION_2026-12-10.md)。以下旧状态保留为历史。


> v0.2.1 补充：GitHub Pages 作为受控线上体验验证；本地 v0.2 已有首次提交，远端仍空。新增手动 CI（默认不发布）及 HTTP 子路径验证，独立 file:// 验收和原开工门槛不变。见 [T00_ONLINE_PREVIEW](T00_ONLINE_PREVIEW.md)。本轮未通过 React 构建、线上部署或产品验收。

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended when available) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** 将 U06-05、U06-07 完整非媒体教学与 U11-01 画幅复用、双路线及最小完整 Brief 连接为可维护的本地工作台。

**Architecture:** 配置驱动教学单元，统一外壳；独立视觉适配器、框架无关领域模型、异步存储端口和独立文件传输。未来服务端优先，不实现后端。仅按真实案例提炼复用能力。

**Tech Stack:** React + TypeScript 验证候选；构建器须能产出无运行时模块导入/数据 fetch 的本地经典脚本。SVG/DOM 为视觉实验候选；Node 测试工具和目标浏览器测试工具由 T00 实测后固定版本，不视为已安装或已确认。失败时复审原生 Web 退路，不静默改栈。

**Spec:** SPEC.md v0.2、PLAN.md v0.2、P2_P3_DECISIONS.md v0.11、P3_VERTICAL_SLICE_PROPOSAL.md（C已确认）、P4_SLICE_DESIGN.md（候选细节），以最新已确认决策为准。此实施计划待批准。独立仓库已核验，首次基线提交待执行。路径均为新仓库拟建文件，不是现有代码路径。

## Global Constraints
- Desktop First；解压 ZIP 后双击 index.html，无需服务器、账户、联网或修改浏览器安全设置。
- 无 AI、外部 Agent 调用、视频编辑器、后端；正式在线版未来服务端优先。保留 JSON 便携恢复，不承诺自动写盘。
- L1/L2/L3 内容组织而非强制步骤；完整实验直接可达；未确认不写入；不设置独立约束强度，不输出空维度，不评分完整度。
- 原仓库只读，复用数据、代码和素材先保留来源与许可证；不得将候选媒体纳入正式包；真实效果与示意严格区分。
- 所有工作在独立研发仓库获确认后进行；每个生产任务先写失败测试、再实现、全量回归，人工审阅后独立提交。不能执行的测试明确 blocked，不通过替代环境冒充。

## Review Focus
- 两个实验实例/场景切换与只读对照不能共享可变对象：T03。
- 未采纳默认值、草稿及跨任务状态不能出现在 Brief：T05、T06。
- 损坏/未知版本/重复 ID/旧强度字段与不兼容快照导入不静默破坏数据：T06。
- 断网、中文/空格目录、权限受限的复制与下载：T00、T07。
- 文字极端参数及竖屏裁切，保留原文、诊断而非无提示变形：T04、T07。

## 拟定目录与接口（待技术门槛确认）
`src/domain/` 纯领域命令/类型；`src/content/` 单元、场景、目录与源数据；`src/experiments/visual/` 独立实例与渲染；`src/app/` 外壳、路线、上下文；`src/ui/` 通用控件和 token；`src/persistence/` 异步端口、内存本地实现、文件编解码；`scripts/` 构建、校验与打包；`tests/` 单元、契约与 E2E。实际文件名可按仓库约定审阅后映射；下列签名用于任务衔接。建议在 T00 通过后锁定 `npm run test`、`npm run build:offline`、`npm run test:e2e`、`npm run package:offline`，在构建说明记录依赖及版本。

### T00 技术门槛与仓库准备（P2/P3；不实施正式产品）
Files: 拟 `docs/adr/0001-offline.md`, `docs/evidence/offline-spike.md`；临时 spike 独立目录。独立仓库已创建，目前为空；探针已在 docs/probe/ 准备。
- [x] 核验独立研发仓库地址、private 属性及写权限（2026-12-10，见 T00 记录）；不修改课程/Skill 源仓库。
- [ ] 完成首次基线提交并核验提交 SHA 与文件树；确认目标桌面浏览器名称、版本与系统。
- [ ] 在可安装依赖的环境以锁定版本现代 React/TS 做最小可丢弃探针：两个独立 SVG 实例、本地静态内容、一段已有2秒技术夹具、文件选择和下载。禁止用旧 React 或本地 HTTP 通过结果替代。
- [ ] 用生产构建模式打包经典脚本/样式/内容，真实双击解压包，断网、中文/空格路径及重开；记录浏览器版本、file URL、网络请求、操作证据和失败。复制权限不足时有可选择文本回退；视频夹具仅验证播放机制。
- [ ] 原生基线与 React 候选按实际证据比较；若受阻，停止正式选型并记录 blocker。确认版本、构建契约、命令、设计审阅与本计划之后方可 T01。不得改管理策略。T00 验证成功也不是 P4 验收。

### T01 内容与资源配置
Files: `src/content/types.ts`, `src/content/catalog.ts`, `src/content/visual-scenes.ts`, `src/content/units.ts`, `scripts/validate-content.ts`, `tests/catalog.test.ts`。
Interfaces: `validateCatalog(catalog): ValidationResult`；`findUnit(id): TeachingUnit | undefined`；`searchUnits(query, moduleId?): UnitHit[]`。Catalog stable module/node/unit/scene/source IDs, availability, source refs, scene version, environmentId, ordered children, focus bindings。用 T-029 CSV 与许可原件，不运行 T-039 示例命令。 
- [x] 先写 `catalog_rejects_duplicate_ids_and_cycles`、`catalog_rejects_unadmitted_media`、`catalog_has_62_candidate_units_only_two_complete_and_one_partial`、`search_same_unit_across_entries`（目录定位不表示可学）、`quarterly_data_totals_98`、`second_test_module_no_shell_change`。
- [x] 运行指定测试确认失败；实现只需本切片的数据注册及构建检查，未建设条目不可进入假页面；测试模块仅测试环境。S02 文案按设计审核并标示教学示意。
- [x] 重跑指定测试、全量测试及构建；检查实际引用和许可；提交内容契约（V02/V03/V04）。

### T02 工作台外壳与路线
Files: `src/app/App.tsx`, `src/app/navigation.ts`, `src/app/TeachingView.tsx`, `src/ui/tokens.css`, `tests/navigation.test.ts`, `tests/e2e/routes.spec.ts`。
Consumes T01。Produces `navigate(target: {route; moduleId; unitId?; taskId?}): void`, `getContext(): RouteContext`；路线和返回位置与任务ID分离。 
- [x] 测试 `learn_without_task`、`task_route_preserved_when_opening_unit`、`search_returns_same_unit`、`collapsed_navigation_has_return`、`unavailable_unit_has_no_fake_experiment`；先运行红灯。
- [x] 实现模块切换、局部目录、全局查阅、任务返回入口、可收起导航；共享 TeachingView，L1/L2/L3 无解锁；核心知识与代表效果入口、展开深入内容，Brief 按需显示。预留 T05 接入，不在此任务实现重复业务。
- [x] 重跑测试与构建；审阅1280×800、1440×900 视觉样例及键盘焦点；提交外壳（V02/V09）。

### T03 独立实验状态及共享视觉适配器
Files: `src/experiments/visual/types.ts`, `src/experiments/visual/state.ts`, `src/experiments/visual/adapter.ts`, `tests/visual-state.test.ts`。
Interfaces: `createVisualState(sceneId, environmentId, contextId): VisualState`；`changeParameter(state,key,value): VisualState`；`resetFocus(state,focus): VisualState`；`previewTransfer(source,target,keys): TransferPlan`；`applyTransfer(target,plan): Result<VisualState>`（检验目标版本/当前值）；`mount(host, context): VisualInstance`，实例提供 `update(state)`, `resize(viewport)`, `dispose()`，只接触自身宿主。scene schema semanticKey/type/unit/version，基准不可变；上下文分独立学习与任务ID。 
- [x] 测试 `same_scene_focus_keeps_palette`、`switch_scene_retains_target`、`readonly_baseline_not_mutated`、`reset_focus_only`、`transfer_rejects_incompatible_or_stale_target`、`two_instances_independent`、`dispose_one_does_not_affect_other`；先红灯。
- [x] 实现纯状态与实例生命周期；可参考历史9项测试但必须按当前接口重写；不要复用旧全局 STAGE/W/H。迁移仅主动提交；实例不修改任务。
- [x] 全量回归、双实例浏览器对照与清理测试；提交（V04/V05）。

### T04 完整非媒体视觉实验及画幅部分验证
Files: `src/experiments/visual/renderer.ts`, `src/experiments/visual/PaletteControls.tsx`, `TypographyControls.tsx`, `RatioControls.tsx`（同目录）, `src/app/VisualLesson.tsx`, `tests/visual-render.test.ts`, `tests/e2e/visual.spec.ts`。
Consumes T01/T03；`renderVisual(state, scene, viewport): RenderModel`（输出可测几何/文字/色值）；`validateVisual(state): Observation[]`；`getAdoptableFields(focus, state): Field[]`（只列可选择，不产生要求）。
- [x] 测试五角色任意有效 HEX、交换不改变其他字段，面积/重心可观察；三个文字角色各五类参数独立控制、长句数字字幕原文保持；极端参数和缺字/裁切有提示；画幅三个比例 × 三适配策略无拉伸、裁切可辨、留边完整、重排可读；显式选画幅不会隐含像素时长。先红灯。
- [x] 用同一个 renderer 与场景配置实现三个焦点；按 P4_SLICE_DESIGN.md 完整教学和操作，基准与对照、局部/整场景复位、迁移预览、键盘控件、专业解释。T-029 数据原样，S02 明确示意；不重做视频。静态界面不宣称真实媒体。
- [ ] 指定测试、全量回归、浏览器截图、覆盖标记与提交均已完成；作者截图自审已完成，所有者/独立专业人员人工教学审阅待补（V03/V04/V05/V09），不虚标整项通过。

### T05 任务、采纳、草稿与 Brief
Files: `src/domain/task.ts`, `src/domain/expression.ts`, `src/domain/brief.ts`, `src/app/ExpressionComposer.tsx`, `src/app/BriefWorkspace.tsx`, `tests/task.test.ts`, `tests/e2e/brief.spec.ts`。
Interfaces: `createTask(baseText): Task`; `adopt(fields, context): Selection`（值快照）；`createDraft(selection, targetTaskId): Draft`; `findSimilar(task,draft): Requirement[]`; `confirm(task,draft,action): Result<Task>`（action add/replace指定id/keep，禁止默认覆盖）；`renderBrief(task): string`；`updateRequirement`/`removeRequirement` 显式命令。Task kind=creativeBrief，schemaVersion=1（新格式候选，带明确 formatId 区别历史探针）、revision、stable id、baseText、requirements[]；Draft 独立归属，Scope={kind:global}|{kind:local,text}，引用自然语言/URL/文件描述，禁止独立 strength。
- [ ] 测试 `base_only_exports`、`untouched_default_no_requirement`、`adopt_default_explicitly`、`only_selected_fields`、`changing_experiment_does_not_rewrite_draft`、`same_dimension_multiple_scopes`、`add_replace_one_keep_remove`、`no_strength_or_empty_dimensions`、`free_text_and_references`、`draft_owner_cannot_cross_task`；13项测试已实际通过，前置红灯原始证据未取得。
- [x] 实现纯命令、按明确字段生成可编辑文本、默认单一描述区、范围全片/自然语言局部、必要时分条、相近项提示及确认。自由文本入口、明确编辑删除、基础需求单独导出；不自动解读语义冲突。系统学习采纳时明确选/建目标任务；已有任务切换不转移草稿。将 T02/T04 接入共享上下文，Brief 可折叠/完整编辑。
- [x] 重跑全量测试、实际Markdown与截图作者自审；提交（V02/V06/V07本阶段工程验证）。

### T06 本地存储与文件恢复
Files: `src/persistence/repository.ts`, `src/persistence/local.ts`, `src/persistence/codec.ts`, `src/persistence/transfer.ts`, `tests/persistence.test.ts`, `tests/e2e/recovery.spec.ts`。
Interfaces: `TaskRepository` 异步 `load(id)`, `save(snapshot,expectedRevision)`, `list()`, `remove(id,expectedRevision)`，能力声明；LocalRepository 当前内存任务，文件另走 `encodeTask(snapshot,options): string` / `decodeTask(text): Result<TaskSnapshot>`；`exportBrief(task)` 独立。候选快照规则见设计；`Result` 区分 ok/invalid/conflict/unsupported/ioFailure，不声称下载已写盘。
- [ ] 测试 `json_roundtrip_preserves_draft_not_in_brief`、`exclude_independent_learning_and_other_tasks`、`optional_snapshot_roundtrip`、`malformed_unknown_version_duplicate_ids_rejected`、`legacy_strength_file_rejected_with_reason`、`incompatible_snapshot_requires_explicit_degraded_restore`、`revision_conflict_keeps_state`、`temporary_url_not_persisted`、`copy_denied_fallback`。建议文件大小上限5 MiB、文本长度100k字符/项，超限明确拒绝；参数类型、ID唯一、归属、版本、原型污染键及不安全 URL 校验。先红灯。
- [ ] 实现先验证再打开、明确切换确认、异步端口、失败反馈、独立文件传输与 Markdown 导出；不接真实后端、缓存或同步。文件附件仅描述与重新选择提示，未打包不承诺恢复。导出不包括凭据、权限、临时 URL；只保存任务所属快照。
- [ ] 实际浏览器文件选择、下载、重开、复制回退与错误文件复测；全量回归；提交（V08）。

### T07 离线交付与综合验收
Files: `scripts/build-offline.ts`, `scripts/package-offline.ts`, `tests/e2e/offline.spec.ts`, `docs/USAGE.md`, `docs/CONTENT_AUTHORING.md`, `docs/evidence/P4_ACCEPTANCE.md`。T00 已固定工具后再执行。
- [ ] 写离线构建验证：入口、资源路径、无外部请求/动态模块/fetch 数据依赖、无未准入媒体；真实浏览器 E2E 验证 V01–V09 + 补充 V10/V11；先见失败或记录实际环境阻塞。
- [ ] 生成干净 ZIP，保留 MIT 等许可与来源、源码及构建说明；源码和最终用户包分离。文档演示新增场景/单元/模块而不改路线核心。
- [ ] 解压到新中文及空格路径，断网双击、全流程、重新导入、键盘、两个视口实测；记录版本、日志、截图、媒体夹具与未通过项。全量测试，审阅后提交；邀请所有者体验并依据实际反馈调整基础设施。不将旧22+9项结果计为P4通过。不宣称62单元或媒体全部完成。

## 依赖关系及交付
T00 → T01 → T02/T03 → T04 → T05 → T06 → T07；T02/T03 可并行但需先固定 T01 接口。正式代码、构建产物、测试证据、使用/内容编写文档、来源许可与实际验收记录为交付物。本计划不含实施代码；所有者审阅及仓库授权后，在可验证环境按任务执行。
