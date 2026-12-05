# Designcraft

面向设计系统的设计知识 skill：原则、语言、流程、颜色、排版、空间与形状、布局、表面与光影、动效、交互状态、数据 / 图形 / 内容、构图、光学对齐、结构方案、项目类型与页面角色、感知质量、评审与风格。让 AI 的判断能引用判据、能算回去，而不是凭感觉。

[![npm](https://img.shields.io/npm/v/@ultime/designcraft?label=%40ultime%2Fdesigncraft&color=black)](https://www.npmjs.com/package/@ultime/designcraft)
[![license](https://img.shields.io/badge/license-MIT-black)](./LICENSE)

---

## 快速开始

```bash
npx skills add ultime-space/skills --skill designcraft
```

装好后对 AI 说：

```text
用 Designcraft 检查这个页面的排版、配色和间距，只读，不改文件。
```

> 带上 `Designcraft` 这个名字最稳；只启用 skill 而不点名时，agent 未必进入该模式。

---

## 能做什么

| 方面 | 做什么 | 入口 |
|---|---|---|
| 整体审计 | 按设计值 → 颜色 → 字阶 → 间距 → 布局 → 状态 → 动效 → 感知质量过一遍 | `scenarios/audit-design-system.md` |
| 设计评审 | 颜色、排版、间距、表面、动效、状态、内容、构图 | `scenarios/review-*.md` |
| 方案与规格 | 页面 / 组件设计规格、结构方案、风格方案、品牌色 | `scenarios/compose-*`、`refine`、`build-style`、`configure-brand-color` |
| 配色方向 | 从情绪词拆成冷暖 / 轻重 / 动静，给色相 / 明度 / 彩度起点 | [`docs/guides/color-selection.md`](./docs/guides/color-selection.md) |
| 诊断与排序 | 感知质量、设计批评、评审排序 | `review-quality`、`review-critique` |
| 修改任务 | 改样式 / 弹出层 / 排版 / 表面 / 响应式 / 间距 | [`docs/USAGE.md`](./docs/USAGE.md) 任务路由 |
| 参考复刻 | 外部风格特征、交互逻辑、差异归因、缺口 | `scenarios/reproduce-style.md` |
| 类型倾向 | 这类项目、这个页面先解决什么 | `docs/practice/project-types.md` |
| Web 实现 | CSS、状态原语、页面壳、缩放容器、图标落地 | [`platforms/web/`](./platforms/web/README.md) |
| 小程序实践 | 胶囊 / 安全区 / 窗口模式 / 按压 / 原生层级 / 单位提醒 | [`platforms/miniprogram/`](./platforms/miniprogram/README.md) |

## 使用说明

完整用法见 [docs/USAGE.md](./docs/USAGE.md)：三种模式、任务路由、提示词、输出与边界。想先试一个场景，直接看下面的「常用场景怎么说」。

## 常用场景怎么说

先说模式（Audit 只读检查 / Plan 只读出方案 / Apply 改文档）、范围、声明底。下面可以直接复制。

**排版评审**

```text
用 Designcraft 评审这份排版，Audit 模式，只读。
范围：<页面 / 组件>；重点看字号是否落在 9 档、角色是否对齐、行高与字距是否合规。
```

**颜色评审**

```text
用 Designcraft 评审这组颜色配对，Audit 模式，只读。
背景：<画布 / 抬升面 / 浮层面 / 凹陷面 / soft / solid>；文字：<颜色值>；给出目标、实测和分级。
```

**结构评审**

```text
用 Designcraft 评审这个页面的间距、控件高度、密度、热区、圆角和边界，Audit 模式，只读。
范围：<移动 / 平板 / 桌面>；重点看是否落在档位、compact 是否兜底热区、是否只有一个滚动容器。
```

**光学对齐**

```text
用 Designcraft 检查这套图标和圆角卡片的光学对齐，Audit 模式，只读。
范围：<图标组 / 卡片列表 / 表单控件>；重点看可见轮廓、文字轴与护角、控件与首行文字。
```

**感知质量诊断**

```text
用 Designcraft 按 scenarios/review-quality.md 诊断这页为什么不够「高级」，Audit 模式，只读。
品类：<…>；价格带：<…>；品牌承诺：<…>；受众：<…>；重点给主信号、缺陷清单与修改顺序。
```

感知质量诊断不产出风格配方，也不新增设计值；它把「高级感」还原成可观察信号，先修缺陷，再调主信号，最后才加装饰。品类、价格带、品牌承诺与受众决定哪种高级；缺失时先问，不要直接套黑金、衬线或大留白。

**参考已有风格复刻**

```text
用 Designcraft 按 scenarios/reproduce-style.md 复刻这个参考风格，Plan 模式。
参考：<截图 / 页面 / 产品>；范围：<整页 / 局部 / 组件>；必须保留：<骨架 / 品牌资产>。
只提取维度关系，不照抄数值；给我差异归因与缺口清单。
```

参考复刻只提取骨架、材质、光影、排版、密度五项特征，再映射到既有维度；交互逻辑不成立时先修逻辑，不靠调数值加深错误。缺层只登记，不新增风格专用设计值。

**配置品牌色**

```text
用 Designcraft 按 scenarios/configure-brand-color.md 检查这个品牌色，Plan 模式。
要求：浅色白字、深色黑字，目标 4.5；给出两端可达值和调整建议。
```

**评审分级**

```text
用 Designcraft 按 scenarios/check-contrast-audit.md 说明这次评审的分级与边界，只读。
重点：哪些是可评审项，哪些是项目自检，哪些是未知底。
```

**结构方案**

```text
用 Designcraft 按 scenarios/refine.md 给这一页 2–3 套结构方案，Plan 模式。
内容固定：<字段与条目数量>；现状：单列列表，用户说太平、没重点；范围：只改排列与密度，不改顺序。
```

Refine 只出方案集：结构用分区链 + 槽位表表达，不产出 HTML、不改文件；用户选定方案后是否落地，由后续请求决定。诊断不成立时，它会直接说「没有值得改的结构问题」，不硬凑方案。

**类型倾向**

```text
用 Designcraft 按 docs/practice/project-types.md 判断这类项目和这个页面先解决什么，Plan 模式。
类型：<官网 / 门户 / 电商 / 工具 / 社区 / 后台 / 游戏 / 公共服务>；阶段：<获客 / 评估 / 决策>；角色：<入口 / 列表 / 详情 / 表单 …>。
只给倾向、代价与不适用项，不套页面模板。
```

这一层只回答「先解决什么」，不替代结构方案。输入：项目类型、阶段、页面角色；输出：类型与角色对照、1–2 件先解决的事、不适用项、业务可自定项。类型卡不是页面模板；同时符合两类时取最影响当前任务的一类，另一类只作权重。

## 适用与归属

- 设计评审、取档建议、设计规格、结构方案、感知质量诊断与类型倾向判断。
- Web 实现与代码反例归 [`platforms/web/`](./platforms/web/README.md)；平台无关的设计判断归 `docs/`。
- 代码架构与代码分层归 Codecraft。
- 文档组织与文档治理归 Docscraft。
- 业务建模、纯视觉美化、品牌创作、插画与图标绘制由各自流程负责。
- 强制检查与阻断性结论由使用者 / 项目流程负责；本 skill 输出报告与建议。

## 结构

```text
designcraft/
├── SKILL.md
├── docs/                 平台中立知识：language / rules / guides / experience / practice
├── platforms/
│   └── web/              Web 实现指南、CSS 代码与反例
├── scenarios/            评审、规格、风格与结构方案场景
├── prompts/              输出格式
└── templates/            报告、规格与方案模板
```

> 平台实现按目录分平台：Web 在 `platforms/web/`，后续增加 `platforms/android/`、`platforms/ios/`；平台无关的知识留在 `docs/`。

## 验证

```bash
npm test              # 知识边界、结构、版本对齐、相对链接与路由
npm run sync:check    # 设计知识与源文档是否一致
npm run release-check # 版本 / CHANGELOG / 打包清单 + 发布内容扫描
npm pack --dry-run    # 查看实际打包文件
```

发布前自检见 [CONTRIBUTING](./CONTRIBUTING.md#发布前自检)。

## 版本与兼容

当前版本 `1.3.0`。自 1.0.0 起冻结导出面：`SKILL.md` 的 name / description、`files[]` 打包清单、`docs/` 分层结构、`platforms/<platform>/` 平台目录、三种模式（Audit / Plan / Apply）与 `prompts/output.md` 的输出契约。1.x 内保持兼容的扩展走 minor，破坏性变更走 major 并写明；历史见 [CHANGELOG](./CHANGELOG.md)。

## 四条底线

1. **判据可引用**：结论必须回到 `docs/` 的规则或可反解的约束；给不出就标「偏好」。
2. **目标先行**：对比度目标 / 档位是设计值，alpha 与色值是载体，不反过来用 alpha 定义档位。
3. **边界清晰**：只给设计知识、报告与建议；强制检查与决策由使用者负责。
4. **平台分开**：平台无关的判断留在 `docs/`，代码实现与反例只放 `platforms/<platform>/`。

## 参考与方法来源

Designcraft 是面向 AI 的设计知识，不复制外部正文。设计时对照过：

- WCAG 2.2：1.4.3 对比度（最低）、1.4.6 对比度（增强）、1.4.11 非文本对比、2.4.7 焦点可见、2.5.8 目标尺寸（最小）
- 移动平台指南与小程序的公开开发文档：标签栏、列表、典型布局、包体与跳转约束
- 国内适老条款：字号、行距、热区与手势限制（只作硬要求标注，不与经验混写）
- Material Design 3：颜色与对比度实践、列表与卡片、典型布局
- 政府服务与电商后台的公开设计体系：表格、摘要列表、资源列表、空态与错误汇总的结构条件
- APCA / WCAG 3 草案：仅作评估参考，不作当前门槛
- 视觉美学与溢价感研究：只取机制与条件，不把包装或广告结论直接写成界面规则

方案库只取结构与适用条件，不复制文案、截图或视觉资产；站点文案的许可未逐项核实，因此不转述原文。

## 许可

MIT
