# P4 验收矩阵 · 待执行

> **2026-12-11｜T04 专业实验工程完成、Pages 上线，人工教学复核仍待补**：所有者授权按 P4 T04 实施测试发布。产品源码 `2285b078989499c67b802a6e404112d472ea0192` 非强制快进合入 main；分支 [48770556960](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48770556960)、[48771368060](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771368060)、[48771674973](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771674973) 三轮均 success，后两轮因截图自审改进字体测量、图表标签、竖屏可读性及 Brief 布局；main [48772101014](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101014) verify/deploy/https全部 success，独立T01 [48772101029](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101029) success。24项内容/导航/状态/渲染逻辑+6项探针+6项白名单=36个独立用例，npm audit当次0漏洞。T02/T03/T04 × HTTP/file:///实际HTTPS × 1280×800/1440×900，共18组真实报告，每组3个本地或同源请求、0页面异常；T04六组每组18种场景/画幅/策略组合，共108次实际组合验证。U06-05五色角色、U06-07三文字角色各五参数完整非媒体实验，U11-01仅画幅三比例三适配，均available且覆盖范围标记正确，其余59项not-built。共享renderVisual/validateVisual/getAdoptableFields及适配器，显式迁移/局部和整场景复位、只读基准、实际字形测量；不写入Selection/Draft/Requirement，不带入像素时长平台。无新增媒体/依赖；Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已独立HTTPS通过。V03/V04/V05/V09已通过本阶段工程验证及作者截图自审，人工专业教学审核、跨设备字体/无障碍、完整V01–V11及Mac物理断网仍待最终验收，不冒充人工审核。T05/T06/T07未启动；下一任务T05任务采纳草稿与Brief。详见 [T04实际执行记录](T04_EXECUTION_2026-12-11.md)。历史v0.2.3清单及v0.2.5交接包不覆盖当前main；v0.2.6快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T03 独立实验状态及共享视觉引擎完成并上线**：所有者授权按P4执行、测试、提交和Pages预览。实际产品源码 `292ef617da8e4fa4c6de5ab2adc71ce59f0a958a` 非强制快进合入main；分支 [48760805369](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48760805369) 与 main [48761054588](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48761054588) 均 success，main verify/deploy/https全部通过。7项T03+6项T01+5项T02+6项旧探针+5项旧白名单+1项工作台白名单，共30个独立用例；18项内容/导航/状态逻辑通过，npm audit当次0漏洞。HTTP/file:///真实HTTPS各两个尺寸，T02/T03合计12组浏览器报告均3个本地或同源请求、0页面异常。T03提供S01/S02独立场景/学习与任务上下文、不可变基准、同场景跨焦点保持、局部/全场景复位、显式迁移及过期/不兼容拒绝，SVG mount/update/resize/dispose；三个代表性参数（强调色、标题字号、画幅等比容纳）可实际操作，完整五色、三文字角色五参数、裁切/留边/重排待T04。无实验写入任务；T05/T06未开始，V04/V05仅本阶段部分通过，完整V01–V11及Mac物理断网仍在T07。Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已上线并独立真实HTTPS通过。下一任务T04。详见 [T03实际执行记录](T03_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json及v0.2.4交接包对应历史快照；v0.2.5完整快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T02 正式工作台外壳完成并已上线**：源码 `0a69a73aadca8eead651f853b698aa1b73bc22e7` 已实际合入 main；分支 [48704106036](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704106036) 和 main [48704378505](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704378505) 均 success，main 的 verify/deploy/https 三个 job 均通过。实际 Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 通过 1280×800、1440×900 的 HTTPS 交互回归；同一构建的 HTTP/file:// 两尺寸也通过，全部六组报告各3个同源或本地资源请求、0页面异常。5项T02逻辑、6项T01、6项探针、5项探针白名单及1项工作台白名单（优化模式重复）通过，共23个不同用例。三个知识页实际可查阅（静态示意），62候选索引、模块目录、本地检索、双路线、会话内单任务及按需 Brief 辅助区；0个已开放实验，T03/T04待建设；Brief编辑和持久化待T05/T06，刷新任务丢失有明确提示。T02 通过本任务验收；V02/V09仅已测范围，V01–V11完整产品验收尚未通过，Mac物理断网保留到T07。下一任务 T03。详见 [T02实际执行记录](T02_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json仍为历史快照；新阶段完整快照由独立handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜所有者正式批准 P4 开工；T01 内容契约通过**：所有者确认 ADR 0001 与 P4 实施计划，Mac 物理断网验收延至 T07，保留最终离线交付硬门槛。T00 开工门槛按此明确调整后关闭（非全部产品验收）。T01 实际代码提交 `61806c09fb767a1d099936c2287363ff5fea513e`，本地 6 项指定测试先红后绿，GitHub [Run #48699848131](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48699848131) success：锁定依赖安装、6项内容测试、内容 TS 编译校验、原探针 6 项逻辑、完整生产构建及静态审计、5 项白名单（正常与优化模式）、npm audit 当次0漏洞。62个原始单元索引、2完整+1部分切片配置、S01/S02，当前全部 not-built；正式界面与实验未实现，V01–V11 未执行。下一项 T02；T03–T07 未开始。详见 [T01 执行记录](T01_EXECUTION_2026-12-11.md)。Pages 仍为 T00 探针；本次未发布。v0.2.3 清单/交接包仍对应历史快照 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2`，不冒充当前文件树。

> **2026-12-10 最新 CI 里程碑（覆盖以下历史阻塞描述）**：私有 main 已推送完整 v0.2.2 历史；第三轮 [Actions #48532738782](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48532738782) 在 `8f8fd911436962853a4051e33e9e0ddb3176bd4e` 上成功，build-and-http / file-url 均通过，deploy 按计划跳过。npm ci、类型检查、6项逻辑、生产构建、静态审计、5项发布白名单及真实 HTTP/file:// Chromium 测试通过；npm audit 当次0漏洞。目标 Mac 物理断网实机、最终技术契约/设计计划审阅、公开产物许可/所有者确认及 Pages HTTPS 验证待完成。T00 部分完成，P4 V01–V11 仍未执行，T01–T07 未启动。详见 [T00 CI 三轮执行记录](T00_CI_2026-12-10.md)。旧版 BASELINE_MANIFEST.json 仅对应 v0.2.2 历史快照，不是当前 main 清单；阶段完整包尚待生成。

> **v0.2.2 本轮实际执行（2026-12-10）**：完整交接包及两笔 Git 历史已核验；GitHub 连接器确认 private/main、push/admin=true、size=0、branches=[]、Actions 0 次。Git CLI 与 npm DNS 失败，完整依赖/构建/类型检查受阻；独立 Chromium file:// 环境诊断仍受管理策略阻断。6项逻辑、5项白名单（正常与优化模式）通过，已修复优化模式绕过白名单缺陷。未推送、未执行远端 CI 或部署，T00 未通过，T01–T07 未启动。最新事实与详细审阅见 [T00_EXECUTION_2026-12-10](T00_EXECUTION_2026-12-10.md)。以下旧状态保留为历史。


> v0.2.1 补充：GitHub Pages 作为受控线上体验验证；本地 v0.2 已有首次提交，远端仍空。新增手动 CI（默认不发布）及 HTTP 子路径验证，独立 file:// 验收和原开工门槛不变。见 [T00_ONLINE_PREVIEW](T00_ONLINE_PREVIEW.md)。本轮未通过 React 构建、线上部署或产品验收。
依据已确认 D10 与 P3_VERTICAL_SLICE_PROPOSAL.md，细化可追踪用例。所有行当前均为未执行；已知 P2 环境阻塞不等于 P4 用例失败或通过。

| ID | 操作与期望 | 责任任务 | SPEC | 证据 | 状态 |
|---|---|---|---|---|---|
| V01 | 干净 ZIP 解压到中文/空格目录，断网双击 index.html，实际 file URL；核心操作无网络/服务依赖 | T00/T07 | AC-01 | 版本、地址、网络日志、截图 | 未执行 |
| V02 | 无任务学习；任务内查阅同一 unitId、Brief 收起与返回；任务内容不变 | T02/T05 | AC-03/10 | 两路线录像/截图、状态断言 | 未执行 |
| V03 | U06-05 五色角色独立选色交换；U06-07 三文字角色五参数和样例；深入知识可达且关键限制可读 | T04 | AC-04 | 操作截图、专业审核、测试 | T04 工程验证通过；人工专业/最终验收待补 |
| V04 | 同一视觉适配器跨焦点、U11-01 三画幅三适配；S02 配置与不同层级测试模块不改路线核心 | T01/T03/T04 | AC-05 | 代码差异与测试 | T04 工程验证通过；人工专业/最终验收待补 |
| V05 | 同场景参数保留；两场景独立、只读基准、局部复位、迁移确认和取消 | T03/T04 | AC-04/06 | 状态断言与双实例截图 | T04 工程验证通过；人工专业/最终验收待补 |
| V06 | 基础需求独立导出；明确采纳默认、单项与组合、自由描述、全片/局部、参考；无强度字段或空维度 | T05 | AC-06/07/08 | 输出样本与测试 | 未执行 |
| V07 | 同类需求新增、替换指定项、保留、删除；未确认草稿与后续实验隔离；任务归属不自动变化 | T05 | AC-06/08 | 前后状态与测试 | 未执行 |
| V08 | 复制及下载 MD；任务 JSON 导出/重开/导入；草稿恢复不确认；错误版本/重复ID/无效文件不覆盖，快照降级须确认 | T06 | AC-09 | 文件、日志、实机证据 | 未执行 |
| V09 | 1280×800、1440×900；键盘与焦点、清晰控件和反馈，按需辅助区，极端参数提示 | T02/T04/T07 | AC-10/11 部分 | 视口截图、人工审核 | T04 工程验证通过；人工专业/最终验收待补 |
| V10（补充） | 原始 T-029 数据哈希、许可、来源与模拟标签；未准入媒体不进包，技术夹具与真实案例区别 | T01/T07 | AC-12 部分 | 来源清单、构建扫描 | 未执行 |
| V11（补充） | 独立源码、构建复现、使用说明、内容扩展示例、测试记录 | T07 | AC-13 部分 | ZIP 清单、复现日志 | 未执行 |

AC-02 全十二维度真实入口、AC-11 正式媒体播放、AC-12 全部案例准入以及 AC-13 最终完整工程交付仍需 P5/P6 范围验收；本切片只能报告已测范围。V01 是硬门槛。历史 P2 22项与9项独立逻辑测试、26项浏览器用例阻塞不计入本矩阵通过数。
