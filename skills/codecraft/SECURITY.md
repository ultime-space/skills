# Security Policy（安全策略）

> 定位：漏洞与凭据泄露的报告方式；不在这里披露细节。
> 状态：现行。
> 关系：文档安全边界见 `docs/shared/00-constitution.md` §3.6；AI 约束见 `docs/shared/02-ai-contract.md`。

## 报告

- 不要在公开 Issue 中粘贴密钥、令牌、客户数据或可利用细节。
- 通过仓库的私有安全通道联系维护者；没有通道时先开一个不含敏感信息的 Issue，说明「需要私下同步」。
- 报告请包含：受影响的版本、最小复现、影响面、建议修复方向。

## 处理

1. 维护者确认后先轮换已泄露的凭据，再修代码。
2. 修复进入 `fix/<主题>` 分支，`rebase main` 后合并。
3. 破坏性修复在 CHANGELOG 标注；需要时补回归测试。

## 范围

- 本包是静态规则与 CLI，不执行网络请求；主要风险是密钥 / 隐私被写进规则、示例或报告。
- 依赖漏洞按 `npm audit` / 依赖升级处理，不在规则层重复实现。

## 威胁模型

- **不可信仓库**：`check`、`audit` 与默认参数的 `plan` 只读扫描、不执行项目命令（2.0 起 `audit` 默认只跑静态规则）；gates 仅在显式 `--run-gates`（audit）/ `--with-gates`（plan）时执行。
- **gate 是任意 shell**：`codecraft.config.json` 来自被审仓库，gates 等于仓库作者可执行的代码；只允许可信分支 / 受保护配置携带 gates。fork PR 不跑 `audit`。
- **env 继承**：gate 继承完整 `process.env`，能读取 CI 中的全部环境变量与密钥。本工具不收紧 env（会打断依赖环境变量的真实 gate）；项目侧在 CI 中使用最小权限凭据。
- **报告泄露**：gate 输出进入报告前做高置信文本级脱敏（`[REDACTED]`，命中数记入 `redacted`），但脱敏不是保证；CI 上传报告前可用 `--no-gate-output` 整体省略输出。
- **init 写盘**：`--name` 只接受安全名称（无分隔符 / 前导点 / 绝对路径），写盘前对每个目标做 root 包含性校验；`init` 只在显式 `--apply` 时写盘。
