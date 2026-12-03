# Designcraft 文档

> 适用：面向 AI 的设计知识索引：平台中立知识 + 平台实现 + 场景 / 输出 / 模板的路由入口。
> 版本：1.2.x（完整版本见 [VERSION](../VERSION)）；变更见 [CHANGELOG](../CHANGELOG.md)。
> 关系：入口见 [SKILL](../SKILL.md)；用法见 [USAGE](./USAGE.md)。

## 索引

| 层 | 入口 | 装什么 |
|---|---|---|
| 设计语言 | [language](./language/README.md) | 九维度设计知识：颜色 / 文字 / 排版 / 布局 / 边界 / 面 / 光影 / 动画 / 结构 |
| 设计规范 | [rules](./rules/README.md) | 原则 / 流程 / 状态 / 判据 / 不变量 / 无障碍 / 评审 / 附录 / 契约 |
| 设计指南 | [guides](./guides/README.md) | 我们的偏好：配色方向 |
| 设计经验 | [experience](./experience/README.md) | 构图 / 风格 / 分离 / 感知质量 / 风格复刻 |
| 业务与类型 | [practice](./practice/README.md) | 结构方案库、项目类型与页面角色 |
| 平台实现 | [platforms/web](../platforms/web/README.md) | Web 实现指南、CSS 代码与反例；后续按同结构增加其它平台 |
| 用法 | [USAGE](./USAGE.md) | 模式、任务路由、提示词、输出与边界 |

## 知识分层

| 层 | 装什么 | 边界 |
|---|---|---|
| 平台中立知识 | `docs/language` / `rules` / `guides` / `experience` / `practice` | 抽象概念、取值、公式、判据；不写代码、产品名、内部路径、日期与变更历史 |
| 平台实现 | `platforms/<platform>/` | 只有这里可以写代码、平台差异与反例；每篇声明平台，不写内部产品与业务 |
| 场景与输出 | `scenarios/` / `prompts/` / `templates/` | 评审与设计规格的场景、输出格式与模板 |

## 单一归属

一条规则只有一个主人；跨文档只引用，不复制正文。

| 主题 | 主人 |
|---|---|
| 维度取值、对比目标、公式与档位 | `docs/language/` 对应维度 |
| 原则、流程、状态、判据、不变量、无障碍、评审 | `docs/rules/` 对应篇 |
| 配色方向 | `docs/guides/` 对应篇 |
| 构图、风格、分离、感知质量、风格复刻 | `docs/experience/` 对应篇 |
| 结构方案库（S1–S16）· 项目类型与页面角色 | `docs/practice/patterns.md` · `docs/practice/project-types.md` |
| Web 实现、平台差异与代码反例 | `platforms/web/` |
| 评审流程与场景 | `scenarios/` |
| 输出格式 | `prompts/output.md` |

## 维护

- 数值、公式与档位表可完整落地，但不新增知识库没有的规则。
- `docs/` 不写实现契约：产品名、代码接口、内部字段、工具命令由实现侧拥有；平台实现只放 `platforms/<platform>/`。
- `practice/` 的类型卡与角色卡是经验、不是规则正文；只作经验，判据与合规结论归规范层。
- 版本变更记录在 [CHANGELOG](../CHANGELOG.md)；历史查 commit。
