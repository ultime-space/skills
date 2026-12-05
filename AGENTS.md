# AGENTS.md — @ultime/skills

> 给在本仓库工作的 AI 与协作者：只放入口与红线。
> 定位：每个 skill 自包含；对外发布到 npm，包内内容会被外部读者直接看到。

## 先读

1. [`README.md`](./README.md) — 安装与 skill 索引。
2. 对应 skill 的 `AGENTS.md` / `SKILL.md` / `README.md` / `VERSION` / `CHANGELOG.md`。
3. 对应 skill 的 `rules/release.md` — 发布前唯一检查清单。

## 知识与实现边界

- 三层：通用知识（跨项目、跨版本稳定的概念 / 判据 / 公式 / 证据）→ 实践经验（有适用条件的推荐、取舍、反例、最小示例）→ 实现细节（代码、接口参数、配置、构建、版本行为）。
- 语言与平台是实践线，不是知识边界：Codecraft 当前以 JS/TS 为实践主线，其它语言暂不覆盖、未来可按并列实践线扩展；Docscraft 不限制文档格式；Designcraft 可写平台对设计的约束与适配提醒，具体实现不写。
- `docs/` 只放平台中立的抽象知识；平台实现与反例只放 `platforms/<platform>/`；平台保留区 / 安全区 / 窗口模式等设计约束可写进设计实践。
- 工具与格式默认是推荐，不是前置条件；除非它本身是产品契约。
- 各 skill 的专属约束见 [`skills/codecraft/AGENTS.md`](./skills/codecraft/AGENTS.md)、[`skills/docscraft/AGENTS.md`](./skills/docscraft/AGENTS.md)、[`skills/designcraft/AGENTS.md`](./skills/designcraft/AGENTS.md)。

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
- **发布流程**：`main` 受保护，发布改动走 PR 并通过 required checks；仓库不允许 merge commit，用 squash 合并。合并后从 `origin/main` 打 `codecraft-v*` / `docscraft-v*` / `designcraft-v*` tag 并推送，由 CI 用 Trusted Publishing 发布；不要本地 `npm publish`。
- 三个包分别跑 `npm test` + `npm run release-check`；designcraft 另跑 `npm run sync:check` 与 `npm run integrity:check`，codecraft 另跑 `npm run self-check`。
- 发布前读对应 `SKILL.md` / `README.md` / `CHANGELOG.md`，确认无内部路径、内部包名、路线图、未发布内容与其它产品名。
