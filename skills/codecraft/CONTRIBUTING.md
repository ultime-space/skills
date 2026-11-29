# Contributing（贡献指南）

> 定位：给贡献者与 AI 的最短协作规则；规范正文在 `docs/`。
> 状态：现行（2026-10）。
> 关系：行为约束见 `docs/shared/02-ai-contract.md`；门禁口径见 `docs/shared/04-gates.md`。

## 工作流

1. 从 `main` 切分支：`feat/<主题>` / `fix/<主题>`。
2. 开发完成后 `git rebase main`，再合并回 `main`；主分支不保留中间提交。
3. 一次提交一件事；提交信息用 `type(scope): subject`，正文写「为什么」。

## 改动规则

- 先改本地底稿，确认后再改 `docs/`；不在本仓保留调研来源。
- 规则改动必须同时更新：规则正文、`evals/golden-tasks.md`、相关测试。
- 契约类改动（档位 / 命名 / 单位 / 角色）整族刷新；零散小改由常规提交处理。

## 验证

```bash
npm test
npm run eval
npm run self-check
npm run release-check # 版本 / CHANGELOG / 打包清单 + 发布内容扫描
npm pack --dry-run    # 查看实际打包文件
node bin/codecraft.mjs check --root <项目>
```

- 新增 / 修改规则必须补测试；没有反例的规则降级为「参考」。
- `release-check` 会按 npm 实际打包清单扫描内部路径、内部包名、本地绝对路径与敏感文件；规则在 `scripts/check-package-content.mjs`，例外写在 `ALLOW` 并注明理由。
- 不提交密钥、客户名、内部路径；发现疑似凭据立即停止并提示轮换。

## 版本

只按 semver，不按「感觉重要」升 major：

- **major**：破坏性变更——规则 ID 语义变更、配置格式不兼容、JSON 输出结构变化。
- **minor**：新能力——CLI 选项、检查规则、适配器、模板、向后兼容的配置字段。
- **patch**：修复、文档、提示词、测试、CI，或无行为变化的内部调整。
- `2.0` 不设时间表；没有破坏性变更就不进 major。
- v1 内容收口未完成前不发版；内容变更先累积在 `CHANGELOG.md` 的当前版本，发布前统一结账。
- 发布前同时改 `VERSION`、`package.json`、`CHANGELOG.md`，并跑 `npm run release-check`、`npm test` 与 `npm pack --dry-run`。
- 跳过的版本号要在 CHANGELOG 里注明「未发布，变更已并入 X.Y.Z」，不留空号。
