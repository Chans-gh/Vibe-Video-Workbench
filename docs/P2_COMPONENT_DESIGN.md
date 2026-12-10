# P2 实验组件与场景契约 v0.1（候选）

| 机制 | 优先共享能力 | 代表场景/单元 | 适配边界 |
|---|---|---|---|
| F1 对照观察 | 预览、并排、同步、基准、媒体状态 | S01/S03/S08、U06-01 | 不用未经观看的素材假装真实对照 |
| F2 参数与空间 | 参数 schema、控件、SVG/Canvas/3D renderer、局部复位 | S01/S02/S07/S08、U06-05/07、U11-01 | 光影和镜头可有独立 renderer；参数语义不同不可迁移 |
| F3 时序节奏 | 单一时间 t、seek/play/pause、曲线和事件、音画适配 | S10/S11/S14、U08-06/07 | 不把帧动画等同于音轨混音，声音必须实际听验 |
| F4 结构组合 | 选择、排序、分组、关系与约束 | U04-01、U06-09 | 不强行通用成剪辑器 |
| F5 关系推演 | 有条件的图解与证据、解释 | U05-01、U12-01 | 不把图解当真实科学模拟 |

## 接口草案
组件通过 `register({id,version,parameterSchema,canUse(scene),mount(host,context),dispose()})` 注册。context 提供只读 scene/config、当前状态、emit(changeParameter/seek/adoptRequest)、本地 asset resolver。组件不直接修改 Task；adoptRequest 携带当前焦点和显式选中字段，仅由领域服务产生 Selection。host 负责键盘焦点、错误降级、切换时清理动画/音频/事件、隐藏面板和状态保留。参数值包含 semanticRole、unit、type、allowedRange（按组件定义）；迁移先检查兼容并给出差异，再确认。基准不可被实验写入；同一 scene + environment + schemaVersion 保留兼容状态。

## 现有资源复用（已核对的 P1 证据，不是已运行代码）
- T-029 真实取得的模拟经营 CSV：本轮直接嵌入并使用其四季度营收数值，保留模拟标签及 MIT 通知。
- C-197 场景使用 Motion 时间驱动暂停动画、响应曲线；可研究 seek 与可重复渲染，不直接引入整个运行时。
- C-072/T-034 模型分离/剖面、材质与相机；后续查清依赖、资产许可、glTF/bin 相对读取与本地加载策略（避免 file fetch）；尚未移植。
- Dark Keynote/News Brief/Style Swap 的既有分镜和配置可适配多个场景；源代码读取得到结构证据，不代表实际浏览器可执行。
以上引用见 P1_MEDIA_ADAPTATION_EVIDENCE.md（P1 Integrated v0.5），仓库固定提交 774a84cf341cc80416601eada8a3548add0dab64。

## 最小验证的边界
三个焦点共享 SVG 画布：强调色、标题字号、画幅，S01 商业汇报与 S02 科普示意具有独立基准，支持显式迁移强调色。不是完整的五色角色、排版参数、重新构图、动态/空间实验；源数据图表的比例只用于技术探针。没有新教学视频；2 秒无声测试图仅验证本地媒体入口，待真实浏览器播放。
