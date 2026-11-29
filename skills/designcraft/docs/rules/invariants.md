<!-- 生成文件，勿手改：由 sync-design-docs.mjs 同步。修改真源后重跑同步。 -->
> 适用：本文件是设计知识投影；维度取值、公式与判据以设计系统 spec 真源为准。
> 生成：勿手改；源 spec/invariants.md（设计系统同层文档）。

## 对比目标总表

**目标取 15 的倍数（APCA Lc），角色一一对应**：结构线 15 / 控件线 30 / 强边界 45 / 辅助文字 60 / 次文字 75 / 主文字 90。

| 对象 | 目标 | 门槛 |
|---|---|---|
| 主文字墨 | ≥90 Lc ∧ ≥7:1（AAA） | 4.5 |
| 次文字墨 | ≥75 Lc ∧ ≥7:1（AAA） | 4.5 |
| 辅助文字墨 | ≥60 Lc | 3.0 |
| 禁用墨 | — | 2.0 |
| 族墨（强 / 中 / 弱） | ≥90 / ≥75 / ≥60 Lc | 4.5 |
| 配对前景（品牌 / 中性实心面） | 4.5 | 4.5 |
| 配对前景（语义三色实心面） | 3.0 | 3.0 |
| 大字号文本 | — | 3.0 |
| 图元 / 控件识别 | — | 3.0 |
| 描边三档 | ≥15 / ≥30 / ≥45 Lc（强档 ∧ ≥3:1；用途见 [§6.6](../language/boundary.md#66-边界焦点与选中)） | — |
| 状态叠墨 | 固定梯度：浅 8 / 12 / 10 / 4%、深 6 / 10 / 8 / 3%（hover / pressed / selected / disabled）；不承诺对比度（用法见 [§4.4.3](../language/color.md#443-状态色派生)） | — |

**使用规则**

- APCA 是设计目标，WCAG 比值是合规门槛；两者分开报告，不互相替代。
- 主 / 次文字默认按 AAA（≥7:1）反解；弱化场景可降到 AA（≥4.5）。辅助文字门槛 3.0，用于元信息与弱化说明；它低于 WCAG 1.4.3 的普通文字 4.5，按 `deviation` 登记，不宣称 AA。
- 目标值是设计值，门槛是可读性下限；两者分开，不互相冒充。
- 目标是**最低值**：反解取「不小于目标的第一格」，实测可以高于目标，不要求恰为 15 的倍数；浅色强边界因 3:1 比值锁落到 55.7 Lc 是预期，不是掉档。
- 目标值只在本文维护，章节正文只写「见本表」；WCAG 门槛按外部标准引用。
- 描边分层：结构线 / 控件线可在画布上作装饰分隔；强边界限平台面 / 纸面内使用，画布侧不承诺 3:1。禁用墨 2.0 属独立门槛，不在 15 倍数阶梯内。
- 未知底、动态背景与整元素透明度不承诺对比结果，按各章的真实背景验证。

## 状态词表

| 状态 | 触发 | 语义 | 主要载体 |
|---|---|---|---|
| rest | 默认 | 无交互 | — |
| hover | 指针悬停 | 指针位置，不承载状态 | 覆盖层 |
| pressed | `:active` | 按下 / 按压 | 覆盖层 |
| focus | `:focus-visible` | 键盘焦点 | 焦点环 |
| selected | 数据态 | 选择结果 | 覆盖层 / 框内指示物 |
| disabled | 原生 `disabled` / `aria-disabled` | 不可用 | 禁用墨 / 属性 |
| dragged | 拖拽中 | 拖拽预览 | 预览层，原位保留占位 |
| drop-target | 可放置 | 放置目标 | 描边 / 覆盖层 |

**使用规则**

- 设计语言统一用 `pressed` 指「按下」，代码里的伪类是 `:active`；不再用 `active` 作为状态名。
- `focus` 是焦点环状态，不计入 fill 的四状态（hover / pressed / selected / disabled）；填充态不派生 focus 颜色。
- 状态只改覆盖层、框内指示物或不触发重排的变形；布局属性不参与状态表达。

## 其他数值的主人

| 数值 / 名字 | 主人 |
|---|---|
| 面阶目标、画布对称比 | [surface-material.md](../language/surface.md#71-面--层级--填充--厚度) |
| 色轴档位、派生参数与 tint | [color.md §4.2.6](../language/color.md#426-色轴值域与派生函数) |
| 阴影三层、环境遮蔽几何 | [light-shadow.md](../language/light-shadow.md#822-投影的三层结构) |
| 时长 / 循环 / 延迟 / 曲线 | [motion.md](../language/motion.md#92-四条轴) |
| 间距 / 尺寸 / 圆角档 | [space-shape.md](../language/structure.md) |
| 字号 / 字重 / 行高 / 字距 | [typography.md](../language/text.md) |

## 名字的主人

| 名字 | 主人 |
|---|---|
| 对比目标、门槛 | 本文件 |
| 状态词表 | 本文件 |
| 光槽（`highlight.key` / `highlight.ambient` / `shade.key` / `shadow` / `occlusion`） | [light-shadow.md](../language/light-shadow.md#84-边界与光影槽位) |
| 面阶 / 厚度（`canvas` / `raised` / `overlay` / `inset` × `flat` / `convex` / `concave`） | [surface-material.md](../language/surface.md#71-面--层级--填充--厚度) |
| 表面风格五维 / 四读法 | [composition.md](../experience/composition.md#136-表面风格五维与四读法) |
| 判据 ID | design-philosophy.md |
