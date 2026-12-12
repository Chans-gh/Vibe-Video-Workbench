# 完整研发基线 v0.2 与仓库治理

> **2026-12-12｜T05 Creative Brief 工程完成并上线**：承接上一轮实际保留的 t05-brief 五笔提交，核验分支 [48780669779](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48780669779) success 后，将产品源码 `602a709bcf1bc783b31e049b6c2b7a121b51345b` 非强制快进合入 main。main [48951351283](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48951351283) verify/deploy/https 全部 success，实际部署 https://chans-gh.github.io/Vibe-Video-Workbench/ 。13项T05（含原10项指定契约）+24项T01–T04+6项探针+6项白名单=49个独立用例，HTTP/file:///实际HTTPS × T02–T05 × 1280×800/1440×900 共24组通过，每组3个本地或同源请求、0页面异常，npm audit分支当次0漏洞。Task/Selection/Draft/Requirement隔离，用户明确采纳字段（含默认值/组合）、编辑自然语言/全片或局部/参考、确认新增/替换指定相近项/保留、编辑删除要求、基础需求独立Markdown及确认项输出。学习路线可明确选当前任务或新建，当前会话只支持一个活动任务，任务文件切换恢复属T06；参考文件仅描述，不上传或实际附加媒体。尚未确认的草稿、实验值不入输出，不新增strength、不填空维度。两轮早期浏览器定位失败记录保留；未取得上一轮实施前十项原始红灯日志，不冒充先红后绿证据。V02/V06/V07本阶段工程验证通过，真实人类体验、T06文件恢复、T07最终验收与Mac物理断网仍待补。T04人工教学审核仍待补。下一任务T06。详见 [T05实际执行记录](T05_EXECUTION_2026-12-12.md)。历史清单及v0.2.6交接包仅对应旧快照，v0.2.7阶段快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T04 专业实验工程完成、Pages 上线，人工教学复核仍待补**：所有者授权按 P4 T04 实施测试发布。产品源码 `2285b078989499c67b802a6e404112d472ea0192` 非强制快进合入 main；分支 [48770556960](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48770556960)、[48771368060](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771368060)、[48771674973](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771674973) 三轮均 success，后两轮因截图自审改进字体测量、图表标签、竖屏可读性及 Brief 布局；main [48772101014](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101014) verify/deploy/https全部 success，独立T01 [48772101029](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101029) success。24项内容/导航/状态/渲染逻辑+6项探针+6项白名单=36个独立用例，npm audit当次0漏洞。T02/T03/T04 × HTTP/file:///实际HTTPS × 1280×800/1440×900，共18组真实报告，每组3个本地或同源请求、0页面异常；T04六组每组18种场景/画幅/策略组合，共108次实际组合验证。U06-05五色角色、U06-07三文字角色各五参数完整非媒体实验，U11-01仅画幅三比例三适配，均available且覆盖范围标记正确，其余59项not-built。共享renderVisual/validateVisual/getAdoptableFields及适配器，显式迁移/局部和整场景复位、只读基准、实际字形测量；不写入Selection/Draft/Requirement，不带入像素时长平台。无新增媒体/依赖；Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已独立HTTPS通过。V03/V04/V05/V09已通过本阶段工程验证及作者截图自审，人工专业教学审核、跨设备字体/无障碍、完整V01–V11及Mac物理断网仍待最终验收，不冒充人工审核。T05/T06/T07未启动；下一任务T05任务采纳草稿与Brief。详见 [T04实际执行记录](T04_EXECUTION_2026-12-11.md)。历史v0.2.3清单及v0.2.5交接包不覆盖当前main；v0.2.6快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T03 独立实验状态及共享视觉引擎完成并上线**：所有者授权按P4执行、测试、提交和Pages预览。实际产品源码 `292ef617da8e4fa4c6de5ab2adc71ce59f0a958a` 非强制快进合入main；分支 [48760805369](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48760805369) 与 main [48761054588](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48761054588) 均 success，main verify/deploy/https全部通过。7项T03+6项T01+5项T02+6项旧探针+5项旧白名单+1项工作台白名单，共30个独立用例；18项内容/导航/状态逻辑通过，npm audit当次0漏洞。HTTP/file:///真实HTTPS各两个尺寸，T02/T03合计12组浏览器报告均3个本地或同源请求、0页面异常。T03提供S01/S02独立场景/学习与任务上下文、不可变基准、同场景跨焦点保持、局部/全场景复位、显式迁移及过期/不兼容拒绝，SVG mount/update/resize/dispose；三个代表性参数（强调色、标题字号、画幅等比容纳）可实际操作，完整五色、三文字角色五参数、裁切/留边/重排待T04。无实验写入任务；T05/T06未开始，V04/V05仅本阶段部分通过，完整V01–V11及Mac物理断网仍在T07。Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已上线并独立真实HTTPS通过。下一任务T04。详见 [T03实际执行记录](T03_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json及v0.2.4交接包对应历史快照；v0.2.5完整快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T02 正式工作台外壳完成并已上线**：源码 `0a69a73aadca8eead651f853b698aa1b73bc22e7` 已实际合入 main；分支 [48704106036](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704106036) 和 main [48704378505](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704378505) 均 success，main 的 verify/deploy/https 三个 job 均通过。实际 Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 通过 1280×800、1440×900 的 HTTPS 交互回归；同一构建的 HTTP/file:// 两尺寸也通过，全部六组报告各3个同源或本地资源请求、0页面异常。5项T02逻辑、6项T01、6项探针、5项探针白名单及1项工作台白名单（优化模式重复）通过，共23个不同用例。三个知识页实际可查阅（静态示意），62候选索引、模块目录、本地检索、双路线、会话内单任务及按需 Brief 辅助区；0个已开放实验，T03/T04待建设；Brief编辑和持久化待T05/T06，刷新任务丢失有明确提示。T02 通过本任务验收；V02/V09仅已测范围，V01–V11完整产品验收尚未通过，Mac物理断网保留到T07。下一任务 T03。详见 [T02实际执行记录](T02_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json仍为历史快照；新阶段完整快照由独立handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜所有者正式批准 P4 开工；T01 内容契约通过**：所有者确认 ADR 0001 与 P4 实施计划，Mac 物理断网验收延至 T07，保留最终离线交付硬门槛。T00 开工门槛按此明确调整后关闭（非全部产品验收）。T01 实际代码提交 `61806c09fb767a1d099936c2287363ff5fea513e`，本地 6 项指定测试先红后绿，GitHub [Run #48699848131](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48699848131) success：锁定依赖安装、6项内容测试、内容 TS 编译校验、原探针 6 项逻辑、完整生产构建及静态审计、5 项白名单（正常与优化模式）、npm audit 当次0漏洞。62个原始单元索引、2完整+1部分切片配置、S01/S02，当前全部 not-built；正式界面与实验未实现，V01–V11 未执行。下一项 T02；T03–T07 未开始。详见 [T01 执行记录](T01_EXECUTION_2026-12-11.md)。Pages 仍为 T00 探针；本次未发布。v0.2.3 清单/交接包仍对应历史快照 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2`，不冒充当前文件树。

> **2026-12-11 线上预览里程碑**：所有者明确接受研发仓库公开；实查 visibility=public。2026-12-10 两次 Pages 发布 [48571884642](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571884642)、[48571905752](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571905752) 均在 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2` 完成 build-and-http、file-url、deploy 三个 job，部署日志输出 https://chans-gh.github.io/Vibe-Video-Workbench/；2026-12-11 所有者报告测试页可打开。仅确认部署与用户访问，不声称 HTTPS 全交互验收或 Mac 物理断网通过；本轮独立网页读取工具未能访问。日常体验以 Pages 为主，最终离线要求不变，发布仅允许审核产物、默认 publish=false；公开仓库的源码与历史不再具有私密性，禁止提交凭据、真实用户数据、未准入媒体。T00 仍待 Mac 实机及最终技术契约/实施计划确认，T01–T07 未开始，V01–V11 未执行。v0.2.3 BASELINE_MANIFEST.json 对应历史快照 175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2，后续文档变化不冒充已验证新快照。

> **v0.2.3（2026-12-10）阶段快照**：第三轮私有 CI 已通过 HTTP 与 file://，完整 Git 历史和原始 artifact 已核验；技术选择及 P4 一致性审阅见 [ADR 0001](adr/0001-offline.md)。目标 Mac 实机及所有者最终确认未完成，Pages 未公开，T00 未关闭，T01–T07 未启动。v0.2.3 清单为本快照文件校验（不含清单自身），旧快照由 Git 历史保留。

> **2026-12-10 最新 CI 里程碑（覆盖以下历史阻塞描述）**：私有 main 已推送完整 v0.2.2 历史；第三轮 [Actions #48532738782](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48532738782) 在 `8f8fd911436962853a4051e33e9e0ddb3176bd4e` 上成功，build-and-http / file-url 均通过，deploy 按计划跳过。npm ci、类型检查、6项逻辑、生产构建、静态审计、5项发布白名单及真实 HTTP/file:// Chromium 测试通过；npm audit 当次0漏洞。目标 Mac 物理断网实机、最终技术契约/设计计划审阅、公开产物许可/所有者确认及 Pages HTTPS 验证待完成。T00 部分完成，P4 V01–V11 仍未执行，T01–T07 未启动。详见 [T00 CI 三轮执行记录](T00_CI_2026-12-10.md)。旧版 BASELINE_MANIFEST.json 仅对应 v0.2.2 历史快照，不是当前 main 清单；阶段完整包尚待生成。

> **v0.2.2 本轮实际执行（2026-12-10）**：完整交接包及两笔 Git 历史已核验；GitHub 连接器确认 private/main、push/admin=true、size=0、branches=[]、Actions 0 次。Git CLI 与 npm DNS 失败，完整依赖/构建/类型检查受阻；独立 Chromium file:// 环境诊断仍受管理策略阻断。6项逻辑、5项白名单（正常与优化模式）通过，已修复优化模式绕过白名单缺陷。未推送、未执行远端 CI 或部署，T00 未通过，T01–T07 未启动。最新事实与详细审阅见 [T00_EXECUTION_2026-12-10](T00_EXECUTION_2026-12-10.md)。以下旧状态保留为历史。


> v0.2.1 补充：GitHub Pages 作为受控线上体验验证；本地 v0.2 已有首次提交，远端仍空。新增手动 CI（默认不发布）及 HTTP 子路径验证，独立 file:// 验收和原开工门槛不变。见 [T00_ONLINE_PREVIEW](T00_ONLINE_PREVIEW.md)。本轮未通过 React 构建、线上部署或产品验收。

2026-12-10：所有者报告仓库已创建；GitHub 连接实查 `Chans-gh/Vibe-Video-Workbench`，owner=Chans-gh，visibility=private，default_branch=main，permissions.push/admin=true，size=0；读取 main/README.md 返回 404 “This repository is empty.”。地址、可见性、权限核验完成；首次提交尚未执行，未声称 main ref 已存在。

## 文档职责与更新规则（建议，非新增产品需求）

| 文件/目录 | 更新触发 |
|---|---|
| ProjectOFF_context.md | 每次关键决策、状态或交接变化 |
| SPEC.md / PLAN.md | 需求或路线图发生已批准的变更；本轮保持 v0.2 |
| P1_* / reused_source/ | 知识、来源、许可或媒体证据实际变化；本轮原样 |
| P2/P3 设计及决策 | 架构或体验有新增确认或纠正 |
| P4 实施计划 / T00 / 验收矩阵 | 工程状态、范围或真实测试结果变化 |
| historical_evidence/ | 历史证据不可覆盖、不可计为本期验收 |

推荐 GitHub 首次提交完成后作为研发单一基线，按 commit SHA 追踪变更，重大阶段输出完整 ZIP 与校验清单；日常不复制全套文档，每次按受影响文件更新。README 指向最新入口，历史资料中的旧状态不覆盖当前状态。未提交前此 ZIP 是本地基线，不是远端快照。

## 首次提交

目前远端空仓库，无可验证的提交 SHA。建议由有权限的开发环境在解压本包后初始化 Git，核对内容及许可证/敏感文件，不提交凭据、node_modules、临时文件、未准入媒体；只向 `https://github.com/Chans-gh/Vibe-Video-Workbench.git` 提交。提交后记录实际 SHA 并核对文件树；如远端已出现提交，先检查并合并，禁止强推。后续以实际提交为准。

## 现有阻塞

现代 React 安装/构建、完整类型检查、真实 file://、目标桌面、依赖安全及许可审计、详细设计与实施计划审阅仍未完成。此前6项逻辑测试证据不变。本轮未重新运行技术测试，不启动 T01，无远程写入。
