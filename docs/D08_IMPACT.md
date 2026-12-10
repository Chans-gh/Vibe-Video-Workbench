# D08 需求修订影响与执行优先级
2026-12-10 | 本轮确认取消独立约束强度。

当前 SPEC.md v0.2、PLAN.md v0.2、P2_STATE_MODEL.md v0.2（候选）和 ProjectOFF v0.14 优先于历史相同主题设计。原 P1 Integrated v0.5 及 P2 Architecture v0.1 包不改写；读取旧包时执行以下替代：

| 历史文档 | 影响 | 新要求 |
|---|---|---|
| P1_TEACHING_UNITS.md 通用应用原则、U12-02 | 原可选强度与选择 Must/Prefer/Suggest | 以自然语言表达真实制作约束，保留专业知识及实验内容 |
| P1_SCENE_AND_INTERACTION_PLAN.md 验证切片 A | 范围、强度与描述 | 范围与描述，不额外分类 |
| P1_TEACHING_UNIT_DESIGNS.md 状态表达、C05 | 强度/冲突 | 以同范围不同画幅要求验证显式冲突处理，不需优先级字段 |
| P2 v0.1 技术探针、P2_TECH_VALIDATION.md | 历史 schema/测试含 strength | 保留历史证据，正式实现按新模型重新验证；不得沿用旧验收结论 |
| 未来内容模板、任务 API、Brief 投影 | 不新建 strength 或优先级标签 | 自然语言原样保存；旧文件迁移需明确审阅，尚未实现 |

此修订仅涉及创作要求的独立强度分类，不删除音乐强度、参考强度等专业知识参数，也不删除硬性制作要求的教学内容。历史文档及 GitHub 保持不变。具体简化布局是设计建议而非新的已批准实现规格。
