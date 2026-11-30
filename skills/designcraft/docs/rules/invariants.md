<!-- 生成文件，勿手改：由知识同步脚本从上游设计知识生成。 -->
> 适用：本文件是设计知识投影；维度取值、公式与判据以包内规则正文为准。
> 生成：勿手改；修改上游真源后重跑同步。

## 对比目标总表

**官方只保留 WCAG 2.x**：target 是设计目标，gate 是允许的最低值。墨 7 / 4.5 / 3 / 2，线 1.16 / 1.45 / 3，族墨 7 / 4.5 / 3。

| 对象 | target | gate |
|---|---|---|
| 主文字墨 | 7 | 4.5 |
| 次文字墨 | 4.5 | 4.5 |
| 辅助文字墨 | 3.0 | 3.0 |
| 禁用墨 | 2.0 | 2.0 |
| 族墨（强 / 中 / 弱） | 7 / 4.5 / 3 | 同 target |
| 配对前景（品牌 / 中性实心面） | 4.5 | 4.5 |
| 配对前景（语义三色实心面） | 3.0 | 3.0 |
| 大字号文本 | 3.0 | 3.0 |
| 图元 / 控件识别 | 3.0 | 3.0 |
| 描边三档 | 结构 1.16 / 控件 1.45 / 强边界 3.0（用途见 [§6.6](../language/boundary.md#66-边界焦点与选中)） | 同 target |
| 状态叠墨 | 统一 alpha：disabled 3.5% / hover 6.5% / selected 9.5% / pressed 12.5%（浅深一致，不承诺对比度；用法见 [§4.4.3](../language/color.md#443-状态色派生)） | — |

**使用规则**

- target 是设计目标，gate 是可读性下限；官方产物低于 target 记 warn、低于 gate 记 deviation，业务自定义产物低于 gate 只记 warn。
- 主 / 次文字按目标反解；辅助文字 3.0 用于大字号或非必要元信息，正文与普通文字仍以 4.5 gate 为准。
- 目标是**最低值**：反解取「不小于 target 的第一格」，实测可以高于 target。
- 目标值只在本文维护，章节正文只写「见本表」；WCAG 门槛按外部标准引用。
- 描边分层：结构线 / 控件线可在画布上作装饰分隔；强边界限平台面 / 纸面内使用，画布侧不承诺 3:1。禁用墨 2.0 属独立门槛。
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
| 色轴档位与派生参数 | [color.md §4.2.6](../language/color.md#426-色轴值域与派生函数) |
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
| 判据 ID | 设计哲学 |
