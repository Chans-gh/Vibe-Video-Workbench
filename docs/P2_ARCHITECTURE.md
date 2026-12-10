# P2 架构研究 v0.1
2026-12-09｜候选方案，待所有者审阅。依据 SPEC §2.4、§3–7、PLAN P2、P1 Integrated v0.5（P1-D01–08）。本次仅技术 spike，不能作为 P4 实装代码。

## 目标与边界
Desktop First，解压双击 index.html，运行无服务器、网络、账户、AI、安装依赖。两路线共享同一教学单元；查阅横跨两路线。62 个知识单元是内容候选，不是页面/组件数。专业实验完整但聚焦；不以填满十二维度衡量学习。P1 正式媒体的取得、授权与播放延后，不得视为通过。独立研发仓库未确认，源仓库只读。

## 路线比较
| 维度 | A 原生模块化 Web + 构建期聚合 | B 组件框架 + 定制经典脚本构建（例如 React/Vue + Rollup） |
|---|---|---|
| 离线入口 | 经典脚本与内嵌 JSON；少运行依赖 | 开发用模块，交付必须检查 IIFE/单入口、动态导入、CSS、字体和资源路径 |
| 配置化内容 | 独立 JSON/TS 数据 + 构建校验 | 同样可做；框架不替代 Schema |
| 复杂组件 | 需自行管理生命周期、状态与事件 | 组件生命周期与组合较成熟，避免全局状态扩散 |
| 测试 | 纯函数 + 浏览器 E2E | 纯函数 + 组件测试 + E2E |
| Agent 维护 | 小模块、明确约定可扩展；DOM 逻辑膨胀风险 | 统一组件契约、类型及工具链，增加依赖与升级成本 |
| 当前证据 | 本轮构建成功，纯模型测试通过；浏览器被策略拦截 | 文档级研究；未安装框架、未构建、未实际运行 |

建议先以 A 作为技术验证基线，而非最终锁定框架。生产方案可采用模块化 TypeScript/JS + 专用打包，若 P3/P4 复杂度证明需要框架，则 B 有合理收益。选型决策必须等相同离线验收和维护样例；不因 A spike 简单就宣称框架无价值。不要在运行时依赖 ESM import / fetch 本地 JSON；MDN 文档指出 file 模块请求存在 CORS 限制，file URL 的 localStorage 行为未定义。Rollup 提供 IIFE 及 inlineDynamicImports，但这不证明任意框架构建自动兼容。
来源：https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_on_the_web ；https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage ；https://rollupjs.org/configuration-options （2026-12-09 查阅）。

## 逻辑职责（不预先固定四套独立平台）
1. Source/content：底本引用、Knowledge、TeachingUnit、Scene、Experiment、Asset、Expression，构建时校验稳定 ID、引用、版本、媒体准入与许可。原始 Markdown 保留可追溯，结构化内容独立于 UI。
2. Presentation：外壳/双路线/查阅导航、L1/L2/L3 渐进内容，统一教学单元渲染；无需复制知识配置。设计 token 与专业实验参数分离。
3. Experiment runtime：注册受控实验组件、场景适配器、预览、参数/时间/对照控制。组件族从实际需求抽象，独立实验允许例外。
4. Intent domain：用户明确采纳的快照、编辑草稿、确认命令、已确认要求、任务；领域层不依赖 DOM、框架或具体媒体。
5. Adapters：本地任务 JSON 导入导出、Brief 投影、复制回退、可选缓存；以后扩展 AI/云服务只保留边界，不写空壳服务。
6. Build/release：开发源码/研究材料与交付 ZIP 分开；单入口经典脚本，构建内嵌静态内容或经典数据脚本，媒体用同目录相对路径（准入后）；本地资源完整性、许可、网络请求扫描、解压测试。

```mermaid
flowchart TD
 A[知识与资源配置] --> B[构建校验和静态聚合]
 B --> C[共享教学单元]
 C --> D[学习路线]
 C --> E[实操路线]
 C --> F[跨路线查阅]
 C --> G[实验注册与场景适配]
 G --> H[明确采纳]
 H --> I[可编辑描述]
 I --> J[显式确认命令]
 J --> K[个人任务]
 K --> L[Brief投影与任务JSON]
```

## 迭代边界
- P2 先解决构建、纯领域模型与离线探针，明确兼容浏览器。P3 并行低保真视觉/流程设计，不把本 spike 的控件或两列布局作为正式 UI。
- P4 建议以 S01 商业汇报为纵向案例，用 U06-05 色板角色/U06-07 排版/U11-01 画幅验证跨知识与跨维度共享，再以 U08-06/07 验证时序机制；场景 S02 可验证迁移。具体范围待评审，P2 不批量实现。
- P5 按已验证机制扩展；P6 前解决媒体实际许可及播放、真实用户使用等剩余项。
