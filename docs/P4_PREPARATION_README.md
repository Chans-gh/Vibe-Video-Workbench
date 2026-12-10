# Vibe Video Workbench · P4 开工准备包 v0.1

历史交接说明（原 P4 Preparation v0.1）；当前状态以根 README、ProjectOFF v0.20、T00 v0.2 和 BASELINE_RELEASE.md 为准。

D10 已确认首个切片范围。P4 正式开发未启动；先完成 P2 技术门槛、P3 详细设计审阅及独立仓库确认。

## 阅读顺序
1. ProjectOFF_context.md v0.17、SPEC.md / PLAN.md v0.2、P2_P3_DECISIONS.md v0.11（最新约束，D08 取消强度字段、D10 确认范围）。
2. P4_SLICE_DESIGN.md、P4_IMPLEMENTATION_PLAN.md、P4_ACCEPTANCE_MATRIX.md（详细设计及计划候选，未测试）。
3. P1_TEACHING_UNITS.md、P1_KNOWLEDGE_MAP.md、P1_SCENE_AND_INTERACTION_PLAN.md、P1_DECISIONS_v0.6.md；reused_source/ 为已经核验的原始源数据与许可，不包含媒体实体。
4. P2_PERSISTENCE_ARCHITECTURE.md、P2_STATE_MODEL.md v0.2 与 P3_* 当前提案；P2_ARCHITECTURE/CONTENT_MODEL/COMPONENT_DESIGN 等早期稿及 P2_TECH_VALIDATION*.md 为历史候选/证据，D08、D10 优先。historical_evidence/ 内两个原始技术研究包仅作为证据，不是产品源码；内部可能保留旧强度字段。历史 P1 中旧要求同样以新决策覆盖，保留专业知识中的强度概念。

禁止把媒体候选、历史技术探针、浏览器阻塞或设计图示当作正式交付通过。当前不选择数据库、后端或正式依赖版本，不改 GitHub。
