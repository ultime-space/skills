# AGENTS.md — Codecraft

> 给在本目录工作的 AI：本包专属入口与红线；通用红线见 [`../../AGENTS.md`](../../AGENTS.md)。
> 定位：JS/TS 代码规范与代码架构 skill；规则正文只在 `docs/`，SKILL 与 README 只放入口与能力表。

## 先读

1. [`SKILL.md`](./SKILL.md) — 任务路由、模式与报告边界。
2. [`README.md`](./README.md) — 能力、适用场景与安装。
3. [`docs/shared/00-constitution.md`](./docs/shared/00-constitution.md) — 共享宪法与 A1–A21。
4. [`rules/release.md`](./rules/release.md) — 发布前检查。

## 专属红线

- 当前以 JS/TS 为实践主线；其它语言暂不覆盖，未来按并列实践线扩展，不写成永久排除。
- 前端与 JS/TS 后端分轨；共享宪法、门禁、模式与输出契约，族卡与架构分端读取。
- 默认只读审计与出报告 / 计划；`check` / `audit` 只做检测，`init --apply` 只在显式要求时写脚手架；不自动修复。
- 平台 / 框架实现不写进知识正文；需要时给核实项，或归实现类 skill 与项目文档。
- 新增或变更规则：先有真实缺陷样本，再补夹具与文档；不新增第二套判定。

## 验证

```bash
npm test
npm run release-check
npm run self-check
```
