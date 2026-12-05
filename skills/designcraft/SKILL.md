---
name: designcraft
description: 面向设计系统的设计知识：原则、语言、流程、颜色、排版、空间与形状、布局、构图、光学对齐、结构方案、项目类型与页面角色、感知质量、评审与风格。用于设计评审、取档建议、设计规格、结构方案、感知质量诊断与类型倾向判断；代码架构与业务建模由其它 skill 负责。
---

# Designcraft

> 方向：设计系统知识。当前覆盖设计原则、设计语言、设计流程、颜色、排版、空间与形状、布局、表面与光影、动效、交互状态、数据 / 图形 / 内容、构图、光学对齐、结构方案、项目类型与页面角色、感知质量、评审与风格。
> 定位：把视觉判断从「看起来差不多」变成「能引用判据、能算回去、能给出建议」；结构方案只给可选结构、代价与偏好，类型倾向只给「先解决什么」，感知质量只给诊断与修改顺序，都不给唯一答案。
> 边界：纯文本设计知识 skill；默认只出评审、诊断与规格报告，不修改设计值或代码，不附带执行脚本；落地与自动化由用户侧决定。

## 范围

| 项 | 内容 |
|---|---|
| 覆盖 | 设计原则与语言、设计流程、颜色、排版、空间与形状、布局、表面与光影、动效、交互状态、数据 / 图形 / 内容、构图、光学对齐、结构方案、项目类型与页面角色、感知质量、评审与风格 |
| 可复用 | 任意设计体系 / 组件产品的设计评审、取档、对比度核对、页面结构、层级、状态、设计规格、结构方案、类型倾向判断、感知质量诊断与风格方案集 |
| 不适用 | 代码规范与代码架构（用 Codecraft）；文档组织（用 Docscraft）；业务建模 |
| 不在范围 | 品牌创作、插画、图标绘制；强制检查与阻断性结论；具体实现、工具命令与框架用法；平台实践只写设计落地所需的最小示例；导航与信息架构、跨页多步流程的编排（页面内步骤与错误呈现仍可评） |

平台对设计决策的约束（系统保留区、安全区、窗口模式、系统手势、设备控件）属于设计知识与实践，可以写；具体实现、接口与框架用法不写。

## 目录

| 目录 | 放什么 |
|---|---|
| `docs/language/` | 平台中立的九维度设计知识：颜色 / 文字 / 排版 / 布局 / 边界 / 面 / 光影 / 动画 / 结构 |
| `docs/rules/` | 平台中立的规范：原则 / 流程 / 状态 / 评审 / 无障碍 |
| `docs/guides/` | 平台中立的偏好：配色方向等 |
| `docs/experience/` | 平台中立的方法论：构图 / 风格 / 间距分组 |
| `docs/practice/` | 结构方案库、项目类型与页面角色 |
| `platforms/web/` | Web 落地约束、单位 / 布局 / 状态最小示例与反例；不写框架应用代码；后续按同结构增加 `platforms/android/`、`platforms/ios/` |
| `platforms/miniprogram/` | 小程序设计实践与平台提醒：胶囊 / 安全区 / 窗口模式 / 按压 / 原生层级 / 单位；不写接口、参数与框架应用代码 |
| `docs/README.md` · `docs/USAGE.md` | 知识索引与用法 |
| `scenarios/` | 各维度评审、内容评审、设计批评、页面 / 组件设计规格、风格构建、品牌色配置、评审分级、结构方案 |
| `prompts/` | 输出格式 |
| `templates/` | 评审报告、品牌色检查表、设计规格、批评报告、风格方案集、方案集 |
| `evals/` | 黄金任务（仓库内，不随包发布） |

## 读法（按任务路由）

| 任务 | 先读 | 产出 |
|---|---|---|
| 设计任务的前置判断 / 流程 | `docs/rules/principles.md` + `docs/rules/process.md` | 设计决策与输出建议 |
| 整体设计审计 / 过一遍 | `scenarios/audit-design-system.md` + `docs/rules/principles.md` + `docs/rules/process.md` | 合并报告（只读） |
| 排版评审 | `docs/language/text.md` + `docs/language/typesetting.md` + `scenarios/review-typography.md` | 评审报告 |
| 颜色评审 / 对比度 / 渐变 | `docs/language/color.md` + `scenarios/review-color.md` | 评审报告 |
| 配色方向 / 从情绪词到三轴 | `docs/guides/color-selection.md` | 方向、起点与收口检查 |
| 间距 / 尺寸 / 圆角 / 边界 | `docs/language/structure.md` + `docs/language/boundary.md` + `scenarios/review-structure.md` | 评审报告 |
| 页面结构 / 栅格 / 响应式 | `docs/language/layout.md` + `scenarios/review-structure.md` | 评审报告 |
| 表面 / 层级 / 光影 | `docs/language/surface.md` + `docs/language/light-shadow.md` + `scenarios/review-depth.md` | 评审报告 |
| 动效 / 反馈 | `docs/language/motion.md` + `scenarios/review-motion.md` | 评审报告 |
| 交互状态 | `docs/rules/states.md` + `scenarios/review-states.md` | 评审报告 |
| 数据 / 图形 / 内容 | `docs/language/color.md` + `docs/language/typesetting.md` + `scenarios/review-content.md` | 评审报告 |
| 构图 / 场景 / 视觉不适定位 | `docs/experience/composition.md` + `scenarios/review-critique.md` | 评审 / 批评报告 |
| 光学对齐 / 图标与文字 / 圆角容器 | `docs/experience/composition.md` + `docs/language/typesetting.md` | 对齐判断与修正建议 |
| 项目类型 / 页面角色倾向（Audit / Plan） | `docs/practice/project-types.md` | 类型与角色对照 + 倾向与不适用项 |
| 结构方案（已有页面换排法） | `docs/practice/patterns.md` + `scenarios/refine.md` | 方案集 |
| 设计批评 | `docs/rules/review.md` + `scenarios/review-critique.md` | 批评报告 |
| 感知质量 / 高级感诊断（Audit） | `docs/experience/perceived-quality.md` + `scenarios/review-quality.md` | 诊断单 + 修改顺序 |
| 页面设计规格 | `docs/experience/composition.md` + `docs/language/layout.md` + `scenarios/compose-page.md` | 设计规格 |
| 组件设计规格 | `docs/language/structure.md` + `docs/rules/states.md` + `scenarios/compose-component.md` | 设计规格 |
| 构建风格 | `docs/experience/style.md` + `scenarios/build-style.md` | 风格方案集 |
| 参考已有风格复刻 | `docs/experience/style.md` + `docs/experience/style-replication.md` + `scenarios/reproduce-style.md` | 风格特征、差异归因与缺口清单 |
| 配置品牌色 | `docs/guides/color-selection.md` + `docs/language/color.md` + `scenarios/configure-brand-color.md` | 可达性结论 + 建议 |
| 审计分级 / 边界 | `docs/language/color.md` + `docs/rules/a11y.md` + `scenarios/check-contrast-audit.md` | 分级说明 |
| Web 实现 / CSS / 状态伪类 / 单位换算 | `platforms/web/README.md` + 对应篇 | 实现建议与代码反例 |
| 小程序设计 / 平台提醒 | `platforms/miniprogram/README.md` | 设计检查与平台核实项 |
| 平台无关的设计判断 | `docs/language` / `docs/rules` / `docs/guides` / `docs/experience` | 设计建议与判据 |
| 使用说明 | `docs/USAGE.md` | 模式、任务路由、提示词与输出边界 |
| 知识库索引 | `docs/README.md` | 阅读顺序与单一归属 |
| 输出格式 | `prompts/output.md` | 报告 / 清单 / 规格 / 方案集 |

## 先读

1. 项目现状、平台、模式、密度与内容最坏情况。
2. `docs/rules/principles.md` 与 `docs/rules/process.md`，确认范围与判断方式。
3. 相关维度文档与 `scenarios/`。
4. 输出按 `prompts/output.md`；模板见 `templates/`。

## 模式

| 模式 | 读写 | 输出 |
|---|---|---|
| **Audit** | 只读 | 评审报告、批评报告、诊断单、一致性检查 |
| **Plan** | 只读 | 设计规格、结构方案集、风格方案集、调整计划 |
| **Apply** | 可改文档或报告，需明确要求 | 改动后的文档；不改代码与设计值 |

Compose（设计规格）、Refine（结构方案）、Critique（设计批评）、Style（风格方案）不再作为模式名，它们是 Plan 或 Audit 下的场景，文件仍在 `scenarios/`。

本 skill 默认出报告；只有明确要求才落到文件。

## 知识分层

| 层 | 装什么 | 规则 |
|---|---|---|
| 平台中立知识 | `docs/language` / `rules` / `guides` / `experience` / `practice` | 抽象概念、取值、公式、判据；不写代码、产品名、内部路径、日期与变更历史 |
| 平台实现 | `platforms/<platform>/` | 只有这里可以写代码、平台差异与反例；每篇声明平台，不写内部产品与业务 |
| 场景与输出 | `scenarios/` / `prompts/` / `templates/` | 评审与设计规格的场景、输出格式与模板 |

> 平台实现按目录分平台：Web 在 `platforms/web/`，后续用 `platforms/android/`、`platforms/ios/` 扩展；平台无关的判断留在 `docs/`。

## 修改任务入口

改样式、主题、浮层、排版、表面或响应式时，先查下限，再查维度，最后给建议；不要先看截图或代码。

1. **先查下限**：对比度、焦点、热区、状态、窄屏、强制颜色、性能。
2. **再查维度**：按任务读 2–3 篇，只取最近可行档；没有就标「需要项目自定义」。
3. **最后给建议**：写依据、代价与不适用项；建议不写成强制检查。

| 修改任务 | 先读 |
|---|---|
| 改样式 / 主题 | `docs/experience/style.md` + `docs/language/surface.md` |
| 改弹出层（带遮罩 / 无遮罩） | `docs/language/surface.md` + `docs/language/layout.md` + `docs/rules/states.md` |
| 改排版 / 字号 | `docs/language/typesetting.md` + `docs/language/text.md` |
| 改表面 / 阴影 | `docs/language/surface.md` + `docs/language/light-shadow.md` |
| 改响应式 / 窄屏 | `docs/language/layout.md` + `docs/language/structure.md` + `docs/experience/style.md` |
| 改组件间距 / 圆角 | `docs/language/structure.md` + `docs/language/surface.md` |

## 工作流

1. 确认范围：模式 / 平台 / 场景 / 目标。
2. 找判据：先定位是原则、语言、颜色、排版、空间形状、光学对齐还是布局；判断「这类项目、这个页面先解决什么」时查 `docs/practice/project-types.md`，出结构方案前先取类型卡与角色卡；判断「为什么显得高级或不高级」时查 `docs/experience/perceived-quality.md`；结构方案的判据仍是 `docs/practice/patterns.md` 条目与五项代价，不是规范条款。
3. 换算：对比度换到 sRGB 相对亮度；透明 / 叠层先合成。
4. 给最近可行档；没有就标「偏好」或「需要项目自定义」。
5. 输出按 `prompts/output.md`，不写实现状态。

## 禁止

- 不发明档位 / 目标；只在既有档位里取最近档。
- 不把 alpha 当设计值；目标是值位，alpha 是载体。
- 不把未知底判成通过；图片 / 动态色标 `unverified`。
- 不在 Audit / Plan 改文件。
- `docs/` 不写实现状态；平台实现只放 `platforms/<platform>/`；不引用内部产品名与内部工具命令。
- 不把建议写成强制检查；不下阻断性结论。
- 不把类型卡当页面模板；类型倾向只调权重，角色任务不被类型覆盖。
- 不新增知识库没有的规则；数值、公式与档位表要与正文一致，并随版本更新。

## 与其它 skill 的边界

- **Codecraft**：代码规范、架构与工程检查。
- **Docscraft**：文档分层、文档治理、ADR。
- **Designcraft**：设计知识、视觉评审、取档与设计规格。
