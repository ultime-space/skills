# Refactor / Review（重构 / 评审）

## 何时用

已有改动或准备改动，需要按规范评审 / 重构。

## 模式

Apply 或 Review（只评审）。

## 步骤

1. 读 diff / 目标文件。
2. 对照该端族卡与规则：前端 `docs/frontend/01-family-cards.md` + `09-audit.md`；后端 `docs/backend/10-family-cards.md` + `13-audit.md`。
3. 跑一次静态检查并记录覆盖：本地有改动用 `codecraft check --changed`；CI 干净工作区用 `codecraft check --since <base> --ci`；存量用 `--baseline`，趋势用 `--compare`。CI 干净工作区单独用 `--changed` 且无变更文件时会 exit 2，改用 `--since <base>`。
4. 列问题：边界、状态、错误、命名、注释、生成物。
5. 出最小改动计划；能不改就不改。
6. Apply：执行 + 跑门禁；Review：只出意见。
7. 按五段式输出：问题 / 最小改动 / 验证 / 风险与回滚 / 边界与归属。

## 输出

- 问题清单（按族卡与 A-ID）
- 最小改动
- 验证命令与结果
- 风险 / 回滚
- 边界与归属（本次不触碰的部分及归属）

## 停止条件

- 需要跨族大改但无测试
- 需要改生成物
- 需要引入新依赖但未确认
