# Vibe Video Learning Workbench

> **2026-12-12｜T05 Creative Brief 工程完成并上线**：承接上一轮实际保留的 t05-brief 五笔提交，核验分支 [48780669779](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48780669779) success 后，将产品源码 `602a709bcf1bc783b31e049b6c2b7a121b51345b` 非强制快进合入 main。main [48951351283](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48951351283) verify/deploy/https 全部 success，实际部署 https://chans-gh.github.io/Vibe-Video-Workbench/ 。13项T05（含原10项指定契约）+24项T01–T04+6项探针+6项白名单=49个独立用例，HTTP/file:///实际HTTPS × T02–T05 × 1280×800/1440×900 共24组通过，每组3个本地或同源请求、0页面异常，npm audit分支当次0漏洞。Task/Selection/Draft/Requirement隔离，用户明确采纳字段（含默认值/组合）、编辑自然语言/全片或局部/参考、确认新增/替换指定相近项/保留、编辑删除要求、基础需求独立Markdown及确认项输出。学习路线可明确选当前任务或新建，当前会话只支持一个活动任务，任务文件切换恢复属T06；参考文件仅描述，不上传或实际附加媒体。尚未确认的草稿、实验值不入输出，不新增strength、不填空维度。两轮早期浏览器定位失败记录保留；未取得上一轮实施前十项原始红灯日志，不冒充先红后绿证据。V02/V06/V07本阶段工程验证通过，真实人类体验、T06文件恢复、T07最终验收与Mac物理断网仍待补。T04人工教学审核仍待补。下一任务T06。详见 [T05实际执行记录](docs/T05_EXECUTION_2026-12-12.md)。历史清单及v0.2.6交接包仅对应旧快照，v0.2.7阶段快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T04 专业实验工程完成、Pages 上线，人工教学复核仍待补**：所有者授权按 P4 T04 实施测试发布。产品源码 `2285b078989499c67b802a6e404112d472ea0192` 非强制快进合入 main；分支 [48770556960](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48770556960)、[48771368060](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771368060)、[48771674973](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771674973) 三轮均 success，后两轮因截图自审改进字体测量、图表标签、竖屏可读性及 Brief 布局；main [48772101014](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101014) verify/deploy/https全部 success，独立T01 [48772101029](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101029) success。24项内容/导航/状态/渲染逻辑+6项探针+6项白名单=36个独立用例，npm audit当次0漏洞。T02/T03/T04 × HTTP/file:///实际HTTPS × 1280×800/1440×900，共18组真实报告，每组3个本地或同源请求、0页面异常；T04六组每组18种场景/画幅/策略组合，共108次实际组合验证。U06-05五色角色、U06-07三文字角色各五参数完整非媒体实验，U11-01仅画幅三比例三适配，均available且覆盖范围标记正确，其余59项not-built。共享renderVisual/validateVisual/getAdoptableFields及适配器，显式迁移/局部和整场景复位、只读基准、实际字形测量；不写入Selection/Draft/Requirement，不带入像素时长平台。无新增媒体/依赖；Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已独立HTTPS通过。V03/V04/V05/V09已通过本阶段工程验证及作者截图自审，人工专业教学审核、跨设备字体/无障碍、完整V01–V11及Mac物理断网仍待最终验收，不冒充人工审核。T05/T06/T07未启动；下一任务T05任务采纳草稿与Brief。详见 [T04实际执行记录](docs/T04_EXECUTION_2026-12-11.md)。历史v0.2.3清单及v0.2.5交接包不覆盖当前main；v0.2.6快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T03 独立实验状态及共享视觉引擎完成并上线**：所有者授权按P4执行、测试、提交和Pages预览。实际产品源码 `292ef617da8e4fa4c6de5ab2adc71ce59f0a958a` 非强制快进合入main；分支 [48760805369](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48760805369) 与 main [48761054588](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48761054588) 均 success，main verify/deploy/https全部通过。7项T03+6项T01+5项T02+6项旧探针+5项旧白名单+1项工作台白名单，共30个独立用例；18项内容/导航/状态逻辑通过，npm audit当次0漏洞。HTTP/file:///真实HTTPS各两个尺寸，T02/T03合计12组浏览器报告均3个本地或同源请求、0页面异常。T03提供S01/S02独立场景/学习与任务上下文、不可变基准、同场景跨焦点保持、局部/全场景复位、显式迁移及过期/不兼容拒绝，SVG mount/update/resize/dispose；三个代表性参数（强调色、标题字号、画幅等比容纳）可实际操作，完整五色、三文字角色五参数、裁切/留边/重排待T04。无实验写入任务；T05/T06未开始，V04/V05仅本阶段部分通过，完整V01–V11及Mac物理断网仍在T07。Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已上线并独立真实HTTPS通过。下一任务T04。详见 [T03实际执行记录](docs/T03_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json及v0.2.4交接包对应历史快照；v0.2.5完整快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T02 正式工作台外壳完成并已上线**：源码 `0a69a73aadca8eead651f853b698aa1b73bc22e7` 已实际合入 main；分支 [48704106036](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704106036) 和 main [48704378505](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704378505) 均 success，main 的 verify/deploy/https 三个 job 均通过。实际 Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 通过 1280×800、1440×900 的 HTTPS 交互回归；同一构建的 HTTP/file:// 两尺寸也通过，全部六组报告各3个同源或本地资源请求、0页面异常。5项T02逻辑、6项T01、6项探针、5项探针白名单及1项工作台白名单（优化模式重复）通过，共23个不同用例。三个知识页实际可查阅（静态示意），62候选索引、模块目录、本地检索、双路线、会话内单任务及按需 Brief 辅助区；0个已开放实验，T03/T04待建设；Brief编辑和持久化待T05/T06，刷新任务丢失有明确提示。T02 通过本任务验收；V02/V09仅已测范围，V01–V11完整产品验收尚未通过，Mac物理断网保留到T07。下一任务 T03。详见 [T02实际执行记录](docs/T02_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json仍为历史快照；新阶段完整快照由独立handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜所有者正式批准 P4 开工；T01 内容契约通过**：所有者确认 ADR 0001 与 P4 实施计划，Mac 物理断网验收延至 T07，保留最终离线交付硬门槛。T00 开工门槛按此明确调整后关闭（非全部产品验收）。T01 实际代码提交 `61806c09fb767a1d099936c2287363ff5fea513e`，本地 6 项指定测试先红后绿，GitHub [Run #48699848131](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48699848131) success：锁定依赖安装、6项内容测试、内容 TS 编译校验、原探针 6 项逻辑、完整生产构建及静态审计、5 项白名单（正常与优化模式）、npm audit 当次0漏洞。62个原始单元索引、2完整+1部分切片配置、S01/S02，当前全部 not-built；正式界面与实验未实现，V01–V11 未执行。下一项 T02；T03–T07 未开始。详见 [T01 执行记录](docs/T01_EXECUTION_2026-12-11.md)。Pages 仍为 T00 探针；本次未发布。v0.2.3 清单/交接包仍对应历史快照 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2`，不冒充当前文件树。

> **v0.2.3（2026-12-10）阶段快照**：第三轮私有 CI 已通过 HTTP 与 file://，完整 Git 历史和原始 artifact 已核验；技术选择及 P4 一致性审阅见 [ADR 0001](docs/adr/0001-offline.md)。目标 Mac 实机及所有者最终确认未完成，Pages 未公开，T00 未关闭，T01–T07 未启动。v0.2.3 清单为本快照文件校验（不含清单自身），旧快照由 Git 历史保留。

> **v0.2.2 本轮实际执行（2026-12-10）**：完整交接包及两笔 Git 历史已核验；GitHub 连接器确认 private/main、push/admin=true、size=0、branches=[]、Actions 0 次。Git CLI 与 npm DNS 失败，完整依赖/构建/类型检查受阻；独立 Chromium file:// 环境诊断仍受管理策略阻断。6项逻辑、5项白名单（正常与优化模式）通过，已修复优化模式绕过白名单缺陷。未推送、未执行远端 CI 或部署，T00 未通过，T01–T07 未启动。最新事实与详细审阅见 [T00_EXECUTION_2026-12-10](docs/T00_EXECUTION_2026-12-10.md)。以下旧状态保留为历史。


独立产品工程完整研发基线 v0.2.2。2026-12-10：所有者报告仓库已创建；GitHub 连接实查 `Chans-gh/Vibe-Video-Workbench`，owner=Chans-gh，visibility=private，default_branch=main，permissions.push/admin=true，size=0；读取 main/README.md 返回 404 “This repository is empty.”。地址、可见性、权限核验完成；首次提交尚未执行，未声称 main ref 已存在。

## 阅读顺序

1. [ProjectOFF v0.22](docs/ProjectOFF_context.md)：最新接手状态，优先于历史记录。
2. [SPEC](docs/SPEC.md)、[PLAN](docs/PLAN.md)、[决策](docs/P2_P3_DECISIONS.md)：当前基线。
3. [P4 详细设计](docs/P4_SLICE_DESIGN.md)、[实施计划](docs/P4_IMPLEMENTATION_PLAN.md)、[验收矩阵](docs/P4_ACCEPTANCE_MATRIX.md)：正式开工前审阅。
4. [T00 工程准备](docs/T00_ENGINEERING_READINESS.md)、[技术探针](docs/probe/README.md)：仅用于技术验证，不是生产代码。
5. [P4 原交接说明](docs/P4_PREPARATION_README.md)：P1/P2/P3 研究、来源与历史证据索引；其旧版本号与包统计是历史记录。

## 初始化与技术门槛

仓库已创建、权限已核验，但尚为空仓库。下一步将本包根目录内容作为首次基线提交；见 [仓库与发布管理](docs/BASELINE_RELEASE.md)。不要将源课程/Skill 仓库作为目标，不提交凭据、用户数据、未准入媒体、node_modules 或构建产物。技术探针内已许可的示例数据及原历史技术夹具仅作研究验证。

T00 尚未通过：首次基线提交、现代 React 依赖安装和构建、真实离线 file://、目标桌面验收与计划审阅均待完成。正常环境验证请按 `docs/probe/README.md` 执行。未通过前不启动 T01，不创建虚假的生产目录或 CI 成功记录。

## 在线体验测试（v0.2.1）

[GitHub Pages 与双轨验证](docs/T00_ONLINE_PREVIEW.md)：已准备手动 Actions 工作流，默认只构建测试；明确审核并选择 publish 才发布模拟探针。远端仍为空，已有 v0.2 本地初始提交，本包为其增量提交候选。不要发布 docs 整体；线上通过不等于离线通过。
