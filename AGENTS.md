# AGENTS.md — @ultime/skills

> 给在本仓库工作的 AI 与协作者：只放入口与红线。
> 定位：每个 skill 自包含；对外发布到 npm，包内内容会被外部读者直接看到。

## 先读

1. [`README.md`](./README.md) — 安装与 skill 索引。
2. 对应 skill 的 `SKILL.md` / `README.md` / `VERSION` / `CHANGELOG.md`。

## 红线

- **子包不写 Ultime 内部材料**：任何子包都不得包含 Ultime 内部目录（`docs/roadmap` / `docs/design-system` / `spec/` 等）、内部路径、内部包名、路线图或未发布内容。skills 是外发包，内部内容写进去就会随 npm 暴露。
- **概念 / 公式用抽象语言**：需要表达设计或工程判断时，写通用概念、条件与公式，不搬运内部正文、不写具体产品的实现细节。
- **知识分层**：`docs/` 只放平台中立的抽象知识，不写代码、实现术语、内部生成链、日期与版本历史；代码实现与反例只放 `platforms/<platform>/`，每篇声明平台，只写客观代码，不写内部产品或业务。
- **跨包依赖只用已发布 npm 版本**：按版本声明，不引用其他包源码或根仓目录。
- **功能变更同批更新**：测试、README、`VERSION`、`CHANGELOG` 一起改；没有功能性更新时只改文档并写明。
- **开发方式**：测试先行；阶段完成先 review 代码与文档；文档简洁、机制优先。
- **测试写抽象逻辑**：测试只断言行为与输出效果，用通用夹具；具体产品名、内部名只放在边界数据里，不写进测试逻辑。
- **公开文档只写用户可感知内容**：CHANGELOG / README 不写内部包名、产品名、测试实现细节或未发布信息。
- **包内只含自身内容**：每个 skill 目录独立自包含，不把其他 skill 或根仓材料复制进来。
- **内容边界**：先按包定位与受众审内容；发布物不含内部路径 / 内部包名 / 路线图 / 未发布内容 / 其它产品名。
- **只写做什么**：README / SKILL / docs 只写负责范围与归属，不写「不做」清单；没写即不做。
- **代码优先自描述**：注释只补充非显然原因、约束与平台差异，不写流程、日期、内部路径或变更日志。

## 发布前

- 每个 skill 的完整清单：`skills/<name>/rules/release.md`。
- 三个包分别跑 `npm test` + `npm run release-check`；designcraft 另跑 `npm run sync:check`，codecraft 另跑 `npm run self-check`。
- 发布前读对应 `SKILL.md` / `README.md` / `CHANGELOG.md`，确认无内部路径、内部包名、路线图、未发布内容与其它产品名。
