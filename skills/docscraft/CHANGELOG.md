# Changelog

## 0.9.0 - 2026-12-05

- 0.8.0 未发布，变更并入 0.9.0。
- 审计输出固定包含 D1–D13 判定表；SKILL 审计路由补 checklist。
- 交付前清单增加机检信号、通用命令与用户自写脚本边界；不依赖任何内部包。
- 新增记录 / 快照类型：只读、带日期与适用版本、不进规范正文、结项后归档。
- 新增 `scenarios/retire-docs.md`：已完成 / 已被取代 / 已被上游接收 / 重复无证据的退役判据，删除 / 归档 / 合并，保留决策与修复记录并检查死链。
- 审计阶段 0 明确 Audit / Plan 只给清单与建议；Apply 时才补齐入口与最小规则。

## 0.7.5 - 2026-12-03

- 发布内容检查新增文档头日期规则：`> YYYY-MM-DD` 形式的外发文档头会被拦下。
- 契约与规则文档头改为只写版本；ADR 索引示例与 Agent Skills 来源说明去掉具体日期。

## 0.7.4 - 2026-11-30

- 发布前检查与对外内容边界同步；README、CONTRIBUTING 与规则正文只写职责与归属。规则与行为无变化。

## 0.7.3 - 2026-11-29

- 版本号随后续发布说明修正同步；规则、内容与行为无变化。
## 0.7.2 - 2026-11-29

- D1 判定补一条反例：**标题相同不等于双真源**。多个 `AGENTS.md` / `rules/` 共享「验证」「目录结构」这类小节名很常见，判的是正文有没有复制同一批事实；反过来，措辞不同但讲同一件事才算双真源。实测四个业务仓库时，按标题聚合会一次报出 42 处，绝大多数是模板小节。
- 单一真源防线同步补同一句；历史版本条目不再提及其它发布包。

## 0.7.1 - 2026-11-30

- 路径检查补一条豁免口径：`fixtures/**` 与示例坏样本里故意保留的失效链接、失效路径要按目录豁免并写明原因，否则已知坏样本每轮都算新缺陷，真正的漂移被淹没。

## 0.7.0 - 2026-11-30

- 新增指南 [图表与示意图](./docs/guides/02-diagrams.md)：按内容选写法（流程 / 依赖 / 状态机用 Mermaid，目录树与公式留代码块，界面层级用嵌套列表，并列取值用表格），并给出箭头读法、节点上限、实线与虚线分工、Mermaid 写法与验收。
- 明确不用框线字符拼界面、布局或示意图：不可 diff、换宽度就错位、读者只能猜对齐。
- `SKILL.md` 路由与 README 补入口；结构测试覆盖该指南的选型 / 读法要点，并检查文档自身不画框线图。

## 0.6.0 - 2026-11-15

- 原则新增「简洁与引用」：一段只表达一个结论；长文先给结论；引用只用于入口、canonical 细节与跨主题，避免 A→B→C 引用链。
- 补两条反模式：正文只有一句「见 X」、用引用链替代正文结论；防漂移指南与检查清单 D1 同步。

## 0.5.2 - 2026-11-13

- 防漂移新增「路径事实漂移」：反引号里的仓库路径不是超链接，死链检查永远报绿，文件移动后静默失效；需单独做存在性检查，省略扩展名时按 `.md` 与 `/README.md` 回退。
- 路径必须标清相对谁（仓库根 / 包 / 业务项目 / 生成物）；包内相对写法（`src/…`）多为约定，只能人工核对；白名单每条写原因。
- 补两条反模式：改计划后没扫入口 README / AGENTS；入口保留与计划相反的旧依赖表述。
- 审计步骤与验收、D6 判定、机检映射、golden task 9 同步覆盖该漂移类型。

## 0.5.1 - 2026-11-11

- 防漂移补链接检查口径：精确大小写、锚点与标题 slug、孤儿文档。

## 0.5.0 - 2026-11-10

- 最低 Node.js 从 20 提升到 22.18；Node 20 已 EOL。
- 开发端固定 Node 24（`.node-version`），CI 增加 Node 22 / 24 双版本验证。
- 产物兼容基线保持 22.18，不因开发端升级改变运行时要求。

## 0.4.2 - 2026-11-10

- 发布内容不再包含 `evals/`；`release-check` 校验开发目录不进 `files`。
- README 标注发布边界：`evals/` / `tests/` / `scripts/` 只在仓库内。
- 包级文档模型把 `agent.md` 并入 `AGENTS.md`：入口与操作约束同一份，减少文件数与重复红线。
- 文档名统一：能力表由 `skills.md` 改为 `SKILLS.md`，包根进入约定名（`llms.txt` 按外部约定保持小写）。
- 补发布边界：`llms.txt` / `SKILLS.md` 随包发布，`AGENTS.md` / `rules/` 留仓。

## 0.4.1 - 2026-11-10

- 新增发布内容检查 `scripts/check-package-content.mjs`：读取 `npm pack` 实际清单，扫描内部仓库路径、内部包名、本地绝对路径与敏感文件；`release-check` 与 `prepublishOnly` 同步执行。
- README / CONTRIBUTING 补检查说明与例外写法。
- `SKILL.md` 模式改为统一表（Audit / Plan / Apply × 读写 × 产物），明确默认出报告，Apply 需明确要求。

## 0.4.0 - 2026-11-04

- `docs/contracts/00-ai-context.md`：补 Agent Skills 标准与预算（frontmatter 必填 / 可选字段、目录约定、三级渐进披露、`skills-ref validate`）与「AGENTS.md vs SKILL.md」选择判据。
- `docs/rules/01-layers.md`：新增「包级文档模型」——每包 README / DESIGN / AGENTS / rules / llms.txt / skills.md / agent.md 的职责、版本戳与指针规则；「新增端 / 包」步骤同步补 AI 三件套。

## 0.3.1 - 2026-11-03

- 文档编号修复：`docs/` 拆子目录时沿用的平铺时代全局序号改为**目录内连续编号**——rules 00–04（05-rule-types→03、06-doc-safety→04）、contracts 00–01（03-ai-context→00、08-checklist→01）、guides 00–01（04-drift-guards→00、06-adr→01）；SKILL / README / prompts / 正文互链与结构测试同步更新。历史 CHANGELOG 条目保留旧路径不改写。
- 打包补齐：`files` 增 `CONTRIBUTING.md` / `SECURITY.md`；新增根级发布配套与两份包内文件（贡献流程 / 漏洞与密钥报告）。
- `author` 与 LICENSE 版权行统一。
- README 结构树补 `scripts/`（release-check），结尾补「贡献与安全」节。

## 0.3.0 - 2026-10-28

- 新增 `docs/rules/06-doc-safety.md`：文档分级、隐私与个人信息、凭据与内部信息、第三方引用、版权与许可、发现后的处置、检查方式与反模式。
- `docs/contracts/08-checklist.md` 新增 D13「安全与引用」，判定范围改为 D1–D13，补一致性检查、机检映射与自检项；结构测试数量同步。
- `SKILL.md` 路由、覆盖与禁止项接入；`prompts/output.md` 补引用格式与隐私规则；`00-principles.md` §9 增加指针；README 同步。

## 0.2.1 - 2026-10-28

- `SKILL.md` 路由补 `docs/rules/02-doc-types.md`（文档类型速查）。
- 新增 docs 路由覆盖测试与 `release-check` 脚本（接入 `prepublishOnly`）。

## 0.2.0 - 2026-10-27

- 新增 `docs/contracts/08-checklist.md`：D1–D12 判定矩阵、判定口径、一致性检查、机检映射、交付前自检与计划表。
- `docs/` 拆分为 `rules/`、`contracts/`、`guides/`；术语表移到 `docs/glossary.md`，`SKILL.md` 路由与 README 同步。
- 新增结构测试：校验清单覆盖 `04-drift-guards.md` 的全部漂移类型，且 ID 唯一。

## 0.1.2 - 2026-10-27

- 统一术语写法：AI 面向文档英文裸写，`README` / 对外报告首次出现标注中文；新增 `docs/07-glossary.md` 与 `tests/terms.test.mjs`；README / SKILL 的名字去掉中文别名。

## 0.1.1 - 2026-10-27

- 验证 npm Trusted Publishing 发布链路；无内容变更。

## 0.1.0 - 2026-10-27

- 初始版本：文档分层、文档类型、AI 上下文、漂移检查、规则治理、ADR。
- 提供 audit / reorganize / write-adr / review-rules 四个场景。
- 提供 AGENTS / rules / ADR 模板与 golden tasks。
- 入口示例统一使用通用 `.agents/rules/`，不绑定单一 agent。
- 新增 npm 包元数据（`@ultime/docscraft`）、结构测试与 CI / 发布流水线。
