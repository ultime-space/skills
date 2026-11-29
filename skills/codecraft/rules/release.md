# 发布前检查

> 定位：codecraft 对外发布前的唯一检查清单；先读本包 README / SKILL 与包定位。
> 状态：现行（2026-11-30）。
> 关系：发布检查脚本见 [release-check](../scripts/release-check.mjs)。

## 一、先定位

- 本包负责：JS/TS 代码规范、代码架构审计与门禁配置。
- 设计知识归 Designcraft；文档组织归 Docscraft；业务架构与业务逻辑归业务侧。
- 新增规则逐项核对：是否有真实缺陷样本；是否能机检；是否出现第二套判定。

## 二、对外内容

- 对外发布物只写做什么与归属；不写「不做」清单，没写即不做。
- 不含内部目录 / 内部路径 / 内部包名 / 路线图 / 未发布内容 / 其它产品名。
- 公开文档只写当前可用能力，不写计划、进度或内部决策。
- 代码注释只补充非显然原因、约束与平台差异，不写流程、日期、内部路径或变更日志。
- `CHANGELOG` 只写本产品；版本条目正文不重复日期。

## 三、版本与产物

- [ ] `VERSION` / `package.json` / `CHANGELOG.md` / tag 一致；版本未占用
- [ ] `npm pack --dry-run` 只含 `SKILL.md` / `README.md` / `bin` / `src` / `docs` / `scenarios` / `adapters` / `prompts` / `templates` / `VERSION` / `CHANGELOG` / `LICENSE` / `CONTRIBUTING` / `SECURITY` / 示例配置
- [ ] `tests/`、`evals/`、`scripts/`、`node_modules/`、`rules/` 不进包
- [ ] 规则 ID、导出面与 README / SKILL 能力表一致

## 四、本包检查

- [ ] `npm test`
- [ ] `npm run release-check`
- [ ] `npm run self-check`
- [ ] `npm pack --dry-run` 核对 tarball
- [ ] 新增或变更规则：夹具先红后绿，规则文档与 CLI 帮助同步

## 五、发布后

- [ ] tag / CI 发布成功；安装验证 `codecraft` 入口与版本
- [ ] 清理过渡标记、旧路径与未发布版本戳；review README、SKILL 与 docs 索引
