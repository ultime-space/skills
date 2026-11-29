<!-- 生成文件，勿手改：由 sync-design-docs.mjs 同步。修改真源后重跑同步。 -->
> 适用：本文件是设计知识投影；维度取值、公式与判据以设计系统 spec 真源为准。
> 生成：勿手改；源 spec/appendix.md（设计系统同层文档）。

## 附录 A 取值来源

本文不保留度量快照。设计值、派生结果与当前取值以各产物文档为准；本文只写目标、公式、关系与评审方式。

- 需要数字时，查对应产物文档或项目声明；
- 需要对比度时，按 §4.1.3 的评价顺序复算；
- 需要档位时，按各维度章节的目标与公式推导。

> 规范写「目标 / 公式 / 关系」，不写「某次配置的结果」。实现覆盖度由各产物自己维护。
## 附录 B 外部标准与出处

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)：对比度、非文本对比、重排、文字间距、焦点、目标尺寸、错误、状态消息。
- [APCA / SAPC（apca-w3 0.1.9）](https://www.npmjs.com/package/apca-w3)：感知对比 Lc；本项目只取官方 W3 常数与 `loBoWoffset` 口径作设计目标。
- [CIE 1976 L\*](https://en.wikipedia.org/wiki/CIELAB_color_space)：语义实心面的浅深切换中点与 ±7 偏移；只作明度定位，不作对比度判断。
- [CSS Color 4](https://www.w3.org/TR/css-color-4/)：OKLCH / oklab / 色域。
- [MDN](https://developer.mozilla.org/)：`font-weight`、`forced-colors`、`color-mix`、`focus-visible`、容器查询、`aria-disabled` 等。
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)：tabs、listbox、disclosure、switch、window splitter 等模式。
- [Material 3](https://m3.material.io/)：窗口尺寸类、canonical layouts、状态层。
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)：size class、safe area、触摸目标、Reduce Motion。
- [Fluent 2](https://fluent2.microsoft.design/)：4px ramp、图标对齐、材质与降级。
- [GOV.UK Design System](https://design-system.service.gov.uk/)：问题页、错误摘要、两栏阅读布局。
- [Carbon Design System](https://carbondesignsystem.com/)：2x Grid、数据可视化色板、UI shell。
## 附录 C 术语表

| 术语 | 含义 |
|---|---|
| **设计值** | 树里的一个节点：名字、类型、值、约束；不等于组件 API。 |
| **role / 角色** | 语义角色的组合节点，只引用原料，不产生新值。 |
| **语义角色** | `{ role: 设计值Path }` 的配套数据，不属于内核原料。 |
| **mode / 模式** | 颜色值按轴的映射（浅 / 深 / 局部）；不是命名的一部分。 |
| **density / 密度** | 角色指向的重映射（comfortable / compact），不是第二套 raw 值。 |
| **surface / 面** | 层级 + 填充 + 厚度：`canvas / raised / overlay / inset` × 填充实现 × `flat / convex / concave`。 |
| **elevation / 层级** | 视觉深度（面差、阴影、高光、`occlusion`），不是堆叠顺序值。 |
| **occlusion** | 环境光遮蔽：居中、四边、无方向，挂在元素上的环境阴影。 |
| **highlight.key** | 全局光的高光，内层亮边，受光边由方位角推出。 |
| **highlight.ambient** | 环境光的高光，内层亮环，无方向；旧称 `rim`。 |
| **shade.key** | 全局光的明暗暗侧，内层暗边。 |
| **明暗** | 凸 / 凹厚度的内层亮边与暗边，对应 `highlight.key` 与 `shade.key`。 |
| **form / 厚度**（token 名保留 `form`） | `flat`（无侧壁）/ `convex`（外凸）/ `concave`（内凹）；决定有没有高光与明暗。 |
| **表面风格五维** | 面差 / 边界 / 间隔 / 光影 / 厚度；只描述表面分隔与纵深，不新增轴。 |
| **四读法** | 边界线 / 边界光影 / 填充差 / 留白缝；只作评审语言，不进入 token / 组件契约。 |
| **scrim** | 全区域半透明背景色，压暗 / 聚焦 / 阻断，不是光影。 |
| **measure / 行宽** | 正文阅读宽度，建议 34em（中文）/ 65ch（英文）；不是 设计值。 |
| **state layer** | 状态覆盖层；依赖底色，不改变几何。 |
| **style / 风格** | 身份维度的协调组合；不是新 设计值、不是新骨架。 |
| **contract / 规范** | 可机检、可复算的约束；与「建议」「风格」分开。 |
