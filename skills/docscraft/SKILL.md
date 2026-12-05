---
name: docscraft
description: 面向 JS/TS 仓库的文档组织与 AI 上下文治理（Docscraft）。用于审计文档分层、整理 README / AGENTS / rules / docs、写 ADR、检查文档漂移与规则过期；不写代码架构。Documentation organization and AI context governance for JS/TS repositories.
---

# Docscraft

> 方向：JS/TS 仓库，默认前端 / Node；文档分层与规则治理不绑定框架，其它技术栈可复用结构与判据。
> 定位：纯文本文档治理 skill；默认只读审计并出报告，不附带检查器或修复脚本；需要机检时按交付前清单的命令自建，或接入项目已有工具链。
> 目标：让文档成为可维护的真源，而不是 AI 的第二次猜测。

## 范围

| 项 | 内容 |
|---|---|
| 覆盖 | README、AGENTS、rules、docs、ADR、CHANGELOG、索引与链接、规则治理、AI 上下文入口、文档安全、第三方引用与版权 |
| 可复用 | 任意仓库的文档分层、单一真源、事实 / 约束 / 判断分类、文档漂移检查 |
| 不适用 | 代码架构规范（用 Codecraft）；业务组件 / API 设计；纯写作润色 |
| 不在范围 | 客户名、本机路径、个人协作偏好；这些留在本地记忆或项目私有文档 |

## 目录

| 目录 | 放什么 |
|---|---|
| `docs/rules/` | 原则、分层、文档类型、规则类型 |
| `docs/contracts/` | AI 入口契约、交付前清单 |
| `docs/guides/` | 防漂移、ADR、图表 |
| `docs/glossary.md` | 术语表 |

## 读法（按任务路由）

| 任务 | 先读 | 产出 |
|---|---|---|
| 审计现有文档 | `docs/rules/00-principles.md` + `docs/rules/01-layers.md` + `docs/contracts/01-checklist.md` + `scenarios/audit-docs.md` | 只读报告 |
| 重整文档结构 | `docs/rules/01-layers.md` + `scenarios/reorganize-docs.md` | 迁移计划；确认后执行 |
| 写 ADR / 决策记录 | `docs/guides/01-adr.md` + `scenarios/write-adr.md` | ADR |
| 画图表 / 示意图 | `docs/guides/02-diagrams.md` | 选型、写法与读法修订建议 |
| 治理规则 / 红线 | `docs/rules/03-rule-types.md` + `scenarios/review-rules.md` | 规则清单 / 到期表 |
| 文档退役 / 归档 | `docs/rules/02-doc-types.md` + `scenarios/retire-docs.md` | 退役清单 / 归档建议 |
| 文档类型速查 | `docs/rules/02-doc-types.md` | 类型映射 |
| 文档安全 / 引用与版权 | `docs/rules/04-doc-safety.md` + `docs/contracts/01-checklist.md` | 检查清单 / 处置建议 |
| 检查 AI 入口 | `docs/contracts/00-ai-context.md` | 入口修订建议 |
| 防漂移 | `docs/guides/00-drift-guards.md` | 检查清单 / CI 建议 |
| 交付前自检 | `docs/contracts/01-checklist.md` | 逐条判定 + 自检结果 |

## 先读

1. 项目 `README.md`、`AGENTS.md`、各端 `rules/`
2. `docs/rules/00-principles.md`
3. 按任务读 `docs/rules/`、`docs/contracts/`、`docs/guides/`；术语写法见 `docs/glossary.md`（AI 文档英文裸写；`README` / 对外报告首次出现标注中文）
4. 相关 `scenarios/`
5. 项目现有 `docs/` 与 ADR
6. 输出按 `prompts/output.md`；审计结论按 `docs/contracts/01-checklist.md` 自检

## 模式

| 模式 | 读写 | 产物 |
|---|---|---|
| **Audit** | 只读 | 文档审计报告：重复真源、入口缺失、规则过期、链接与事实漂移 |
| **Plan** | 只读 | 迁移 / 合并 / 拆分方案与回滚点 |
| **Apply** | 可改文档，需明确要求 | 改动后的文档与检查结果 |

默认出报告；只有明确要求才改文档。

## 报告与执行边界

- **触发词决定模式**：审计、看看、过一遍 → 只读报告；修改、修复、执行、应用 → 才进入 Apply；不确定时先问或只出报告。
- **Audit / Plan**：只读；输出结论、范围与方法、证据、未执行项与局限；不改文件、不安装工具、不提交。
- **Apply**：只在用户明确要求时进入；列出改了什么、怎么验、如何回滚；不把「已给建议」写成「已修复」。
- **执行**：skill 不附带检查器或修复脚本；需要机检时按交付前清单的命令自建，或接入项目已有工具链。
- **报告口径**：`0 findings` 只写静态未命中；未执行的命令、测试与脚本检查单列，不能写成通过。

## 工作流

1. 确认范围：仓库 / 目录 / 读者（人 / agent / 维护者）。
2. 画出现有文档地图：入口、正文、决策、生成物、索引。
3. 找第二真源与过期规则；按事实 / 约束 / 判断分类。
4. 出最小改动计划：先修入口与错误事实，再合并重复正文。
5. Apply 时同步更新入口、正文、链接与索引。
6. 跑验证：链接、生成物比对、规则到期、示例可执行。
7. 报告改了什么、为什么、怎么验、风险。

## 禁止

- 不复制上游文档正文；用 canonical link + 本地差异。
- 不把 `.agents/rules/` 当正文；它只做入口索引。
- 不在 README 与 rules 各写一份同一规则。
- 不把判断型规则写成硬门禁；没有 owner 与复核日期就不算稳定规则。
- 不写度量快照；写查询命令。
- 不把客户名、本机路径、内部工具路径写进公开文档。
- 把隐私、凭据或客户数据写进文档；引用第三方不标来源或超范围复制。
- 不让 AI 单独定稿判断型规则；只给选项与代价。
- 不在 Audit / Plan 模式改文件。

## 与 Codecraft 的边界

- Codecraft：代码分层、依赖方向、状态与错误处理、代码门禁。
- Docscraft：文档分层、入口、真源、规则治理、ADR、文档漂移。
- 两者可互相引用，但不复制对方正文。
