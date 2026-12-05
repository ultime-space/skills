# AGENTS.md — Docscraft

> 给在本目录工作的 AI：本包专属入口与红线；通用红线见 [`../../AGENTS.md`](../../AGENTS.md)。
> 定位：纯文本文档治理 skill；默认只读审计并出报告，不附带检查器或修复脚本。

## 先读

1. [`SKILL.md`](./SKILL.md) — 任务路由、模式与报告边界。
2. [`README.md`](./README.md) — 能力与安装。
3. [`docs/rules/00-principles.md`](./docs/rules/00-principles.md) — 文档原则与分层。
4. [`docs/contracts/01-checklist.md`](./docs/contracts/01-checklist.md) — 交付前判定表。
5. [`rules/release.md`](./rules/release.md) — 发布前检查。

## 专属红线

- 不限制用户文档格式；只治理文档分层、单一真源、规则、模板与漂移。
- 默认 Audit / Plan 只读；Apply 只在明确要求时改文档。
- 需要机检时给检查信号、通用命令与证据格式；执行归消费方工具链。
- 不新增包内检查脚本或 CLI；不把内部包写成前置依赖。
- 不把代码架构、设计判断、业务内容写进本包。

## 验证

```bash
npm test
npm run release-check
```
