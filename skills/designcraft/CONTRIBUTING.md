# Contributing（贡献指南）

> 定位：给贡献者与 AI 的最短协作规则；规范正文在 `docs/`。

## Git 流程

1. 从 `main` 切 `feat/<主题>` / `fix/<主题>` / `docs-<主题>`。
2. 开发完成后 `git rebase main`；一次提交一件事，提交信息用 `type(scope): subject`，正文写「为什么」。
3. push 分支并开 PR；CI 必须通过，评论必须解决。
4. 用 rebase / squash 合并，删除分支；`main` 不保留中间提交。
5. 不直接 push `main`，不 force push、不删除 `main`；`main` 受保护，管理员也一样。
6. 发布按包版本打 tag，由 CI 执行；tag 规则见仓库保护设置。

## 改动规则

- 规则改动必须同时更新：`docs/` 正文、`SKILL.md` 路由表、相关场景 / 测试。
- 契约类改动（目标值 / 命名 / 评审分级 / 边界）整族刷新；零散小改由常规提交处理。
- 提炼不能新增知识库没有的规则；需要新增时先补对应主题文档，再同步场景与测试。
- `docs/practice/patterns.md` 是经验方案，不是规则：新增条目只改它、`templates/option-set.md` 与 evals，不改判据，也不新增档位。

## 验证

```bash
npm test              # 知识边界、结构、版本对齐、相对链接、SKILL 路由与适用范围头
npm run sync:check    # 知识文件是否与知识源一致（知识源不在本仓库时跳过）
npm run release-check # 版本 / CHANGELOG / 打包清单 + 发布内容扫描
npm pack --dry-run    # 查看实际打包文件
```

- 新增 / 修改文档结构必须过 `npm test`；被引用的路径必须存在。
- `docs/` 的 language / rules / guides 与 experience 的构图 / 风格 / 分离由维护者同步生成；其余篇直接维护。改生成篇要先改知识源，再重跑同步；直接手改会被 `sync:check` 拦下。
- `release-check` 会按 npm 实际打包清单扫描内部路径、内部包名、本地绝对路径与敏感文件；规则在 `scripts/check-package-content.mjs`，例外写在 `ALLOW` 并注明理由。
- 不提交密钥、客户名、内部路径；发现疑似凭据立即停止并提示轮换。

## Review

提交 PR 前自查五件事：

- **文档**：README / 用法 / 示例是否仍准确；链接、版本、CHANGELOG 是否同步。
- **注释**：只写为什么、约束、反直觉处；不复述代码。
- **冗余**：同一事实只有一份正文；新增说明先改知识源，其他位置只留指针。
- **缺漏**：新增能力是否有入口、示例与验证命令。
- **漂移**：`package.json` / README / `CHANGELOG` / VERSION 版本是否一致。

机械检查交给 CI；人审看架构、边界、语义与取舍。

## 发布前自检

1. `VERSION` / `package.json` / `CHANGELOG.md` 版本一致（`npm test` 会校验）。
2. `npm test` 通过。
3. `npm run sync:check` 通过（知识文件与知识源一致）。
4. `npm run release-check` 通过。
5. `npm pack --dry-run` 确认打包清单只含预期文件。
6. 独立代理回归：至少覆盖入口、列表、详情、官网各一个样本；只给 skill 文件与页面路径，不给口头解释，不读既有评测记录。
7. 发布由维护者执行；先确认该版本未发布，再发布。

## 版本

只按 semver：

- **major**：破坏性变更——路由结构不兼容、模板字段删除、配置格式变化。
- **minor**：新能力——新场景、新模板、新规则文件、向后兼容的结构调整。
- **patch**：修复、文档、提示词、测试、CI，或无行为变化的内部调整。
