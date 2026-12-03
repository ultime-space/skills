# 发布前检查

> 定位：designcraft 对外发布前的唯一检查清单；先读本包 README / SKILL 与包定位。
> 状态：现行。
> 关系：发布检查脚本见 [release-check](../scripts/release-check.mjs)；同步见 [sync-design-docs](../scripts/sync-design-docs.mjs)。

## 一、先定位

- 本包负责：平台中立的抽象设计知识、平台实现指南、评审建议、取档与结构方案。
- 代码架构归 Codecraft；文档组织归 Docscraft；强制检查与决策归使用者。
- 新增知识逐项核对：是否与知识源一致；是否出现第二份取值；是否越出设计知识范围；平台实现是否只放在 `platforms/<platform>/`。

## 二、对外内容

- 对外发布物只写做什么与归属；不写「不做」清单，没写即不做。
- 不含内部目录 / 内部路径 / 内部包名 / 路线图 / 未发布内容 / 其它产品名。
- 公开文档只写当前可用能力，不写计划、进度或内部决策。
- 代码注释只补充非显然原因、约束与平台差异，不写流程、日期、内部路径或变更日志。
- `CHANGELOG` 只写本产品；版本条目正文不重复日期。

## 三、版本与包体

- [ ] `VERSION` / `package.json` / `CHANGELOG.md` / tag 一致；版本未占用
- [ ] `npm pack --dry-run` 只含 `SKILL.md` / `README.md` / `docs` / `platforms` / `scenarios` / `prompts` / `templates` / `VERSION` / `CHANGELOG` / `LICENSE` / `CONTRIBUTING` / `SECURITY`
- [ ] `tests/`、`evals/`、`scripts/`、`node_modules/`、`rules/` 不进包
- [ ] 生成文件带「生成文件，勿手改」标记，无内部源路径与产品身份
- [ ] 包内相对链接全部指向随包发布的文件

## 四、本包检查

- [ ] `npm test`（含 `check-knowledge`）
- [ ] `npm run sync:check`
- [ ] `npm run release-check`
- [ ] `npm pack --dry-run` 核对 tarball
- [ ] 生成文件与知识源一致；场景层无过期取值

## 五、发布后

- [ ] tag / CI 发布成功；安装验证 `SKILL.md` 与 `docs/` 可达
- [ ] 清理过渡标记、旧路径与未发布版本戳；review README、SKILL 与 docs 索引
