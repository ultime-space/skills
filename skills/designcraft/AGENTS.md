# AGENTS.md — Designcraft

> 给在本目录工作的 AI：本包专属入口与红线；通用红线见 [`../../AGENTS.md`](../../AGENTS.md)。
> 定位：平台中立的抽象设计知识 + `platforms/<platform>/` 实践；默认只出评审、诊断与规格报告，不修改设计值或代码。

## 先读

1. [`SKILL.md`](./SKILL.md) — 任务路由、模式与输出边界。
2. [`README.md`](./README.md) — 能力与安装。
3. [`docs/README.md`](./docs/README.md) — 知识索引与单一归属。
4. [`rules/release.md`](./rules/release.md) — 发布前检查。

## 专属红线

- `docs/` 只放平台中立的抽象知识；不写代码、产品名、日期与版本历史。
- 平台对设计的约束（系统保留区、安全区、窗口模式、系统手势、设备控件）可写进设计实践；具体实现、接口与框架用法不写。
- 平台实现与反例只放 `platforms/<platform>/`；每篇声明平台，不写内部产品与业务。
- 生成投影带「生成文件，勿手改」标记；改知识源后跑同步与完整性检查，不手改生成物。
- 新增知识先与知识源核对；不出现第二份取值，不越出设计知识范围。

## 验证

```bash
npm test
npm run sync:check
npm run integrity:check
npm run release-check
```
