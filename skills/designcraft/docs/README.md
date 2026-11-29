# Designcraft 文档

> 定位：面向 AI 的设计知识索引：五层知识 + 场景 / 输出 / 模板的路由入口。
> 状态：现行（1.1.x）；版本与变更见 [CHANGELOG](../CHANGELOG.md)。
> 关系：入口见 [SKILL](../SKILL.md)；用法见 [USAGE](./USAGE.md)；维护与同步口径见 [CONTRIBUTING](../CONTRIBUTING.md)。

## 索引

| 层 | 入口 | 装什么 | 维护 |
|---|---|---|---|
| 设计语言 | [language](./language/README.md) | 九维度取值投影：颜色 / 文字 / 排版 / 布局 / 边界 / 面 / 光影 / 动画 / 结构 | 生成物 |
| 设计规范 | [rules](./rules/README.md) | 原则 / 流程 / 状态 / 判据 / 计算索引 / 无障碍 / 评审 / 附录 / 契约 | 生成物 |
| 设计指南 | [guides](./guides/README.md) | 我们的偏好：配色方向、页结构、缩放容器 | 生成物 |
| 设计经验 | [experience](./experience/README.md) | 构图 / 风格 / 风格复刻 / 间距分组 / 感知质量 / 风格百科 | 生成物 |
| 业务与类型 | [practice](./practice/README.md) | 结构方案库、项目类型与页面角色 | 本包维护 |
| 用法 | [USAGE](./USAGE.md) | 模式、任务路由、提示词、输出与边界 | 本包维护 |

## 内容分块

| 块 | 来源 | 更新方式 |
|---|---|---|
| 设计语言 / 规范 / 指南 / 经验 | 设计系统文档 | 由同步脚本按白名单生成，属派生块；不手改、不保留第二份取值 |
| skill 独有（practice / scenarios / prompts / templates） | 本 skill | 唯一真源，不反向同步 |

生成物带「生成文件，勿手改」标记，随包发布、自包含、不含外部路径；真源更新后重跑同步并核对漂移。冲突时改生成配置，不回写真源。

## 分层页面（完整清单）

生成物各层的索引页列出该层全部文件，可从 [language](./language/README.md) / [rules](./rules/README.md) / [guides](./guides/README.md) / [experience](./experience/README.md) 进入；本包维护的 [practice](./practice/README.md) 列出结构方案与类型卡。

## 单一归属

一条规则只有一个主人；跨文档只引用，不复制正文。

| 主题 | 主人 |
|---|---|
| 维度取值、对比目标、公式与档位 | `language/` 对应维度 |
| 原则、流程、状态、判据、不变量、无障碍、评审 | `rules/` 对应篇 |
| 配色方向、页结构、缩放容器 | `guides/` 对应篇 |
| 构图、风格、风格复刻、间距分组、感知质量 | `experience/` 对应篇 |
| 结构方案库（S1–S16）· 项目类型与页面角色 | `practice/patterns.md` · `practice/project-types.md` |
| 评审流程与场景 | `scenarios/` |
| 输出格式 | `prompts/output.md` |

## 维护

- 数值、公式与档位表可完整落地，但不新增真源没有的规则。
- 不写实现契约：产品名、代码接口、内部字段、工具命令由实现侧拥有。
- `practice/` 的类型卡与角色卡是经验、不是规则正文；只作经验，判据与合规结论归规范层。
- 版本变更记录在 [CHANGELOG](../CHANGELOG.md)；历史查 commit。
