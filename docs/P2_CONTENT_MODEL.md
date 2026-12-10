# P2 内容与配置模型 v0.1（候选）
依据 SPEC §3、§4、§7 与 P1_TEACHING_UNITS.md、P1_SCENE_AND_INTERACTION_PLAN.md、P1_MEDIA_MANIFEST.csv。模型是逻辑契约，不绑定数据库或框架。构建期检查全部 62 条，逐步完善结构化字段；当前 spike 的字段为从 Markdown 原文提取的六个键值，不是最终 Schema。

| 对象 | 稳定键 | 关键字段/约束 |
|---|---|---|
| Source | sourceId | repo, commit, path, anchor/line, sourceKind=底本/教学示例/外部补充, 证据状态 |
| Dimension | D01…D12 | 标题、类别、概览、顺序仅供展示 |
| Knowledge | knowledgeId | dimensionId, term, definition, concepts[], conditions[], examples[], sources[], relatedIds[]；保留原文归属 |
| TeachingUnit | U06-05 等 | dimensionId, knowledgeIds[], title, summary, sections L1/L2/L3, mechanismIds[], experimentBindings[], sceneIds[], assetRefs[], expressionIds[], observation, acceptance, sources[] |
| Experiment | experimentId/version | componentId, config, parameterSchema, compatibility, supportedModes[], resetPolicy, expressionMapping |
| Scene | sceneId/version | label, context, sourceRefs[], assetRefs[], baseline, schemaVersion, semanticRoles, supportedComponents[] |
| Asset | assetId | type, source, hash, expectedBytes, localPath, rightsStatus, actualVerification, observationRefs；HOLD/候选不得装入正式产品 |
| Expression | expressionId/version | targetDimension, sourceUnit, eligibleSelections[], formatterId, editableExample；只用明确选项 |

## 配置示例（语义示例，非完整实现）
```json
{"schemaVersion":1,"unit":{"id":"U06-05","dimensionId":"D06","title":"色板角色","mechanisms":["F2","F4"],"experimentBindings":[{"experimentId":"visual-palette","focus":"accent","sceneIds":["S01","S02"]}],"assetRefs":["C-210-16x9.mp4"],"sourceRefs":[{"id":"T4.2"}],"expressionIds":["palette-accent"]}}
```
正式 schema 应验证来源、引用存在、ID 唯一、媒体状态、场景/组件兼容、参数范围与默认值、描述模板仅引用明确采纳字段、L3 可选且不创建解锁等级。P1 单元中同一知识可组合多机制；O 类 84 专项类型为可查阅索引，不复制为 84 实验。

## 构建与扩展
新增知识：改源内容、注册稳定 ID、加入教学单元关联，构建校验；不改双路线核心。新增场景：提供语义角色、教学基准、资源及授权、适配组件和反例。新增实验：实现显式契约与最小控制变量测试，不强制兼容所有场景。新增媒体：先取得原文件、哈希/解码/视听/许可，确认离线路径和引用范围。版本变化保留 ID 映射，废弃项需显式迁移或只读历史；不可静默修改历史任务要求。

## 本轮构建证据
`spike/build.py` 从当前 62 条设计记录提取 ID、标题、维度与六个字段，并嵌入经典脚本；同时嵌入 T-029 原始 4 行 CSV。没有将所有记录标为已实现交互；只有三个焦点存在探针配置。正式细粒度 Schema、来源引用交叉校验与迁移尚待架构审阅。
