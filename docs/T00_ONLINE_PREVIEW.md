# T00-Online｜GitHub Pages 与线上浏览器验证（v0.2.1）

> **2026-12-12｜T05 Creative Brief 工程完成并上线**：承接上一轮实际保留的 t05-brief 五笔提交，核验分支 [48780669779](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48780669779) success 后，将产品源码 `602a709bcf1bc783b31e049b6c2b7a121b51345b` 非强制快进合入 main。main [48951351283](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48951351283) verify/deploy/https 全部 success，实际部署 https://chans-gh.github.io/Vibe-Video-Workbench/ 。13项T05（含原10项指定契约）+24项T01–T04+6项探针+6项白名单=49个独立用例，HTTP/file:///实际HTTPS × T02–T05 × 1280×800/1440×900 共24组通过，每组3个本地或同源请求、0页面异常，npm audit分支当次0漏洞。Task/Selection/Draft/Requirement隔离，用户明确采纳字段（含默认值/组合）、编辑自然语言/全片或局部/参考、确认新增/替换指定相近项/保留、编辑删除要求、基础需求独立Markdown及确认项输出。学习路线可明确选当前任务或新建，当前会话只支持一个活动任务，任务文件切换恢复属T06；参考文件仅描述，不上传或实际附加媒体。尚未确认的草稿、实验值不入输出，不新增strength、不填空维度。两轮早期浏览器定位失败记录保留；未取得上一轮实施前十项原始红灯日志，不冒充先红后绿证据。V02/V06/V07本阶段工程验证通过，真实人类体验、T06文件恢复、T07最终验收与Mac物理断网仍待补。T04人工教学审核仍待补。下一任务T06。详见 [T05实际执行记录](T05_EXECUTION_2026-12-12.md)。历史清单及v0.2.6交接包仅对应旧快照，v0.2.7阶段快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T04 专业实验工程完成、Pages 上线，人工教学复核仍待补**：所有者授权按 P4 T04 实施测试发布。产品源码 `2285b078989499c67b802a6e404112d472ea0192` 非强制快进合入 main；分支 [48770556960](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48770556960)、[48771368060](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771368060)、[48771674973](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48771674973) 三轮均 success，后两轮因截图自审改进字体测量、图表标签、竖屏可读性及 Brief 布局；main [48772101014](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101014) verify/deploy/https全部 success，独立T01 [48772101029](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48772101029) success。24项内容/导航/状态/渲染逻辑+6项探针+6项白名单=36个独立用例，npm audit当次0漏洞。T02/T03/T04 × HTTP/file:///实际HTTPS × 1280×800/1440×900，共18组真实报告，每组3个本地或同源请求、0页面异常；T04六组每组18种场景/画幅/策略组合，共108次实际组合验证。U06-05五色角色、U06-07三文字角色各五参数完整非媒体实验，U11-01仅画幅三比例三适配，均available且覆盖范围标记正确，其余59项not-built。共享renderVisual/validateVisual/getAdoptableFields及适配器，显式迁移/局部和整场景复位、只读基准、实际字形测量；不写入Selection/Draft/Requirement，不带入像素时长平台。无新增媒体/依赖；Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已独立HTTPS通过。V03/V04/V05/V09已通过本阶段工程验证及作者截图自审，人工专业教学审核、跨设备字体/无障碍、完整V01–V11及Mac物理断网仍待最终验收，不冒充人工审核。T05/T06/T07未启动；下一任务T05任务采纳草稿与Brief。详见 [T04实际执行记录](T04_EXECUTION_2026-12-11.md)。历史v0.2.3清单及v0.2.5交接包不覆盖当前main；v0.2.6快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T03 独立实验状态及共享视觉引擎完成并上线**：所有者授权按P4执行、测试、提交和Pages预览。实际产品源码 `292ef617da8e4fa4c6de5ab2adc71ce59f0a958a` 非强制快进合入main；分支 [48760805369](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48760805369) 与 main [48761054588](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48761054588) 均 success，main verify/deploy/https全部通过。7项T03+6项T01+5项T02+6项旧探针+5项旧白名单+1项工作台白名单，共30个独立用例；18项内容/导航/状态逻辑通过，npm audit当次0漏洞。HTTP/file:///真实HTTPS各两个尺寸，T02/T03合计12组浏览器报告均3个本地或同源请求、0页面异常。T03提供S01/S02独立场景/学习与任务上下文、不可变基准、同场景跨焦点保持、局部/全场景复位、显式迁移及过期/不兼容拒绝，SVG mount/update/resize/dispose；三个代表性参数（强调色、标题字号、画幅等比容纳）可实际操作，完整五色、三文字角色五参数、裁切/留边/重排待T04。无实验写入任务；T05/T06未开始，V04/V05仅本阶段部分通过，完整V01–V11及Mac物理断网仍在T07。Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 已上线并独立真实HTTPS通过。下一任务T04。详见 [T03实际执行记录](T03_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json及v0.2.4交接包对应历史快照；v0.2.5完整快照由handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11｜T02 正式工作台外壳完成并已上线**：源码 `0a69a73aadca8eead651f853b698aa1b73bc22e7` 已实际合入 main；分支 [48704106036](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704106036) 和 main [48704378505](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48704378505) 均 success，main 的 verify/deploy/https 三个 job 均通过。实际 Pages https://chans-gh.github.io/Vibe-Video-Workbench/ 通过 1280×800、1440×900 的 HTTPS 交互回归；同一构建的 HTTP/file:// 两尺寸也通过，全部六组报告各3个同源或本地资源请求、0页面异常。5项T02逻辑、6项T01、6项探针、5项探针白名单及1项工作台白名单（优化模式重复）通过，共23个不同用例。三个知识页实际可查阅（静态示意），62候选索引、模块目录、本地检索、双路线、会话内单任务及按需 Brief 辅助区；0个已开放实验，T03/T04待建设；Brief编辑和持久化待T05/T06，刷新任务丢失有明确提示。T02 通过本任务验收；V02/V09仅已测范围，V01–V11完整产品验收尚未通过，Mac物理断网保留到T07。下一任务 T03。详见 [T02实际执行记录](T02_EXECUTION_2026-12-11.md)。v0.2.3 BASELINE_MANIFEST.json仍为历史快照；新阶段完整快照由独立handoff工作流生成，外部清单绑定精确提交。

> **2026-12-11 线上预览里程碑**：所有者明确接受研发仓库公开；实查 visibility=public。2026-12-10 两次 Pages 发布 [48571884642](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571884642)、[48571905752](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48571905752) 均在 `175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2` 完成 build-and-http、file-url、deploy 三个 job，部署日志输出 https://chans-gh.github.io/Vibe-Video-Workbench/；2026-12-11 所有者报告测试页可打开。仅确认部署与用户访问，不声称 HTTPS 全交互验收或 Mac 物理断网通过；本轮独立网页读取工具未能访问。日常体验以 Pages 为主，最终离线要求不变，发布仅允许审核产物、默认 publish=false；公开仓库的源码与历史不再具有私密性，禁止提交凭据、真实用户数据、未准入媒体。T00 仍待 Mac 实机及最终技术契约/实施计划确认，T01–T07 未开始，V01–V11 未执行。v0.2.3 BASELINE_MANIFEST.json 对应历史快照 175d9cc7e6b8085fa51fab3c9ea84907c7e0e0c2，后续文档变化不冒充已验证新快照。

> **2026-12-10 最新 CI 里程碑（覆盖以下历史阻塞描述）**：私有 main 已推送完整 v0.2.2 历史；第三轮 [Actions #48532738782](https://github.com/Chans-gh/Vibe-Video-Workbench/actions/runs/48532738782) 在 `8f8fd911436962853a4051e33e9e0ddb3176bd4e` 上成功，build-and-http / file-url 均通过，deploy 按计划跳过。npm ci、类型检查、6项逻辑、生产构建、静态审计、5项发布白名单及真实 HTTP/file:// Chromium 测试通过；npm audit 当次0漏洞。目标 Mac 物理断网实机、最终技术契约/设计计划审阅、公开产物许可/所有者确认及 Pages HTTPS 验证待完成。T00 部分完成，P4 V01–V11 仍未执行，T01–T07 未启动。详见 [T00 CI 三轮执行记录](T00_CI_2026-12-10.md)。旧版 BASELINE_MANIFEST.json 仅对应 v0.2.2 历史快照，不是当前 main 清单；阶段完整包尚待生成。

> **v0.2.2 本轮实际执行（2026-12-10）**：完整交接包及两笔 Git 历史已核验；GitHub 连接器确认 private/main、push/admin=true、size=0、branches=[]、Actions 0 次。Git CLI 与 npm DNS 失败，完整依赖/构建/类型检查受阻；独立 Chromium file:// 环境诊断仍受管理策略阻断。6项逻辑、5项白名单（正常与优化模式）通过，已修复优化模式绕过白名单缺陷。未推送、未执行远端 CI 或部署，T00 未通过，T01–T07 未启动。最新事实与详细审阅见 [T00_EXECUTION_2026-12-10](T00_EXECUTION_2026-12-10.md)。以下旧状态保留为历史。


日期：2026-12-10。所有者提出采用 Pages 直接线上实测。线上体验测试作为补充，不取消 SPEC/PLAN v0.2 的离线最终交付要求，不宣称 T00 或 P4 通过。

## 1. 仓库与状态
目标：Chans-gh/Vibe-Video-Workbench（Private；保持私有）。本轮读取 main/BASELINE_MANIFEST.json 返回 404 “This repository is empty.”；此前本地基线提交 e687af14af58e89c72bd241e95a0a6609c3d0ac6 已包含76份文件。当前 GitHub/npm DNS 不可解析，连接器无 Pages 设置、手动 workflow dispatch 或完整本地仓库传输操作；未向远端写入。新版包在前次提交基础上添加第二个本地提交，未推送。

## 2. 双轨验证设计
- 同一份 React+TS+esbuild T00 探针生产构建，仍是待验证候选；不实现正式产品。
- GitHub Actions 手动运行：安装依赖（无锁文件首次 install，生成并保留 lockfile 证据；后续经审阅固定后 npm ci）、依赖审计、类型检查、6项逻辑测试、构建、静态审计、真实 Chromium HTTP 子路径测试、发布目录白名单校验。安装和审计失败会阻断后续；不能绕过安全问题。
- 独立 job 对同一构建产物执行原 file:// 自动化测试，独立记录；线上可以在该 job 失败时发布经过 HTTP 验证的探针，但离线门槛不解除。目标桌面真实断网双击仍需人工验证。
- 在线部署默认关闭。手动 workflow 的 publish=false 只产生私有 Actions artifacts。只有 owner 确认内容可以公开、Pages 已配置并手动选择 publish=true、main 分支及前置 job 通过后，才发布。
- 发布仅 docs/probe/pages-preview/ 白名单中的编译脚本、CSS、HTML、技术夹具和许可证，不发布仓库根目录、docs 文档、源课程、CSV 原文件、真实用户信息、证据、lockfile 或 source map。注意编译 JS 会包含探针内嵌的原公开 MIT 模拟数据（T-029）及前端代码，发布前须确认许可与内容。测试使用模拟数据和技术夹具，不上传真实用户任务。Pages 不提供服务端用户存储，未来服务端优先不变。
- 个人私有仓库通常须 GitHub Pro 等支持计划才能启用 Pages；发布站点通常公开。不得为了启用 Pages 将整个私有研发仓库改公开。若要求私密访问，选择具备访问控制的预览环境，不用隐藏 URL 充当权限。

## 3. 首次启动（所有者操作）
1. 将 v0.2.1 bundle 放入正常网络开发机。在该目录执行：
   ```sh
   git clone -b main Vibe-Video-Workbench-Baseline-v0.2.1.bundle Vibe-Video-Workbench
   cd Vibe-Video-Workbench
   git remote set-url origin https://github.com/Chans-gh/Vibe-Video-Workbench.git
   git ls-remote origin
   ```
   成功且为空，或远端 main 恰为前次已知初始提交 e687af14af58e89c72bd241e95a0a6609c3d0ac6，才 `git push -u origin main`；其他提交先检查合并，禁止强推。若本地已有旧克隆，使用新目录避免覆盖。
2. 在 GitHub Actions 找到 “T00 browser verification and optional Pages preview”，Run workflow，publish 保持 false。查看日志与 artifacts（含 lockfile、依赖审计、截图、两种测试报告）。若 Actions 未开启，在仓库设置检查权限；运行费用按 GitHub 账户方案，未验证额度。
3. 经发布内容审核且账户支持 Pages 后，Settings → Pages → Build and deployment → Source → GitHub Actions。再次手动运行并选择 publish=true。以部署 job 输出的 page_url 为准，预计项目地址 https://chans-gh.github.io/Vibe-Video-Workbench/，目前未上线，不保证可访问。
4. 发布后在真实 HTTPS 地址验收：页面载入无错误；A 调至40，B 保持70；卸载/重挂 B；导出 JSON、刷新、重新导入、错误 JSON 保留状态；视频技术夹具播放；桌面视口布局；DevTools 网络无第三方请求；记录部署 SHA、URL、浏览器/系统、截图。公开页面不得测试真实用户数据。HTTP CI 测试不替代此项。
5. 后续在 T01–T07 实施过程中复用同一产品代码的受控预览发布链；完整知识、媒体公开准入另评估。P4 正式切片仍按原计划审阅与门槛，不因加入 Pages 自动授权实施。

## 4. 本轮验证
- 从原 v0.2 Git bundle 克隆，75项 SHA256 清单匹配。
- 新增白名单测试 4 项通过（允许清单、拒绝额外私有文档、拒绝符号链接、拒绝缺文件）；原探针6项逻辑测试再次通过。
- YAML 静态解析通过；Python 语法检查通过。仅验证本地可执行部分；无 GitHub Actions 实际运行、无现代 React 构建、无 HTTP/HTTPS 浏览器通过证据、无实际发布 URL；现有 file:// 限制保留。
- 新增 workflow、测试及发布白名单均为工程候选；Action 版本及权限仍需真实运行核验，未锁定传递依赖。SPEC/PLAN v0.2、P1 原底本与历史证据不变。

参考：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site ; https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
