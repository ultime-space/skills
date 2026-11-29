<!-- 生成文件，勿手改：由 sync-design-docs.mjs 同步。修改真源后重跑同步。 -->
> 适用：本文件是设计知识投影；维度取值、公式与判据以设计系统 spec 真源为准。
> 生成：勿手改；源 spec/computation.md（设计系统同层文档）。

## 一、为什么要分三类

公式选值类内容回答三个不同的问题，放错层会漂移：谁定**算法**、谁定**目标**、谁定**取向**。判据是「这段公式服务谁」——只服务一个维度就跟维度走，跨多个维度或供开发调用就进规范层。

| 类 | 回答什么 | 归属 | 为什么 | 例 |
|---|---|---|---|---|
| **维度派生** | 这个维度的取值怎么算出来 | **设计语言**（维度正文） | 公式与该维度的档位、角色同源，拆开就出现第二真源 | 面阶 `白极 ÷ 1.125^n`、光晕 `halo_n = 8 × 2^(n−1)`、曲线族 `cubic-bezier(t,…)`、同心 `内半径 = 外半径 − 内衬` |
| **跨维度基准** | 多个维度共用什么目标、怎么取整 | **规范层**（invariants / contract） | 一个目标被多维度引用，必须单点维护 | APCA 15 倍数 Lc 目标、WCAG 门槛、状态叠墨系数、`ceiling` 取整 |
| **数学取向** | 为什么偏这套数学、什么样的数算「美」 | **设计哲学**（根） | 是价值判断与审美取向，不是可执行公式 | 对称 ≠ 相等、守恒替代相等、感知均匀优先于数值均匀、倍数优于一次性值 |

> **不是把公式搬出设计语言**。公式正文留在它产生取值的维度文件；本文件只登记「去哪查、谁实现、怎么验」，是开发入口与对账表，不产生第二份公式。

## 二、归属判据（写新公式时先过）

| 问什么 | 落到 |
|---|---|
| 公式只算出一个维度的档位 / 角色？ | 该维度正文的「属性结构」节内，与值写在一起 |
| 公式被两个以上维度引用，或定义了共用目标？ | `spec/invariants.md` 的目标总表，维度只引用 |
| 公式对应 core 的一个导出函数或合同检查？ | 在本文件 §三 登记一行：真源锚点 + 实现 + 检查 ID |
| 这是一条「为什么用这种数」的主张？ | `design-philosophy.md` 的元判据 / 原则，不在语言层复制 |
| 这是某个产品的具体 seed 值或配置？ | 产物文档（`docs/core/usage.md`、`tools.md`），不进设计文档 |

**公式条目的写法**（写在维度正文里，本文件不复制）：

```md
**<公式名>**：`输出 = 表达式`

- 输入：<哪几个量、来自哪个维度或 seed>。
- 约束：<取整方式、边界、失效条件>；目标与门槛见 [invariants](invariants.md)。
- 反例 / 风险：<算错会怎样>。
- 实现与验收：见 [computation](computation.md) 对应行。
```

## 三、公式索引（开发入口）

一行一条公式；**真源**列指向维度正文的公式，**实现**列指向 core 导出，**检查**列是合同检查 ID。任何一条改动按「先改真源 → 同步实现 → 重跑检查」的顺序，不在本文件改数值。

| 公式 / 派生 | 回答什么 | 设计语言真源 | core 实现 | 合同检查 |
|---|---|---|---|---|
| 对比度反解（APCA Lc 目标 → sRGB） | 前景墨取到什么值 | [color §4.1–4.2](../language/color.md#41-颜色空间与评价尺度) | `solveLightnessOnLight` / `solveLightnessOnDark` / `solveToneAgainst`（`model/color/math.ts`） | 报告类，见 color §4.7 |
| alpha / 覆盖率反解 | 半透明叠色取多少 | [color §4.3](../language/color.md#43-中性色与表面) | `solveAlpha` / `solveCoverage` | — |
| 中性色阶与画布明度曲线 | 中性档怎么派生 | [color §4.3](../language/color.md#43-中性色与表面) | `neutralRamps` / `solveCanvasTone` / `ladderCurve` | — |
| 面阶 `浅 = 白极 ÷ 1.125^n` / `深 = 黑极 × 1.125^n` | 面阶明度怎么取 | [surface §7.1](../language/surface.md#71-面--层级--填充--厚度) | `deriveColor`（`model/color/derive.ts`） | 报告类，见 surface §7.8 |
| 圆角 `半径 = (n−1) × base` | 圆角档怎么派生 | [structure §6.5](../language/structure.md#65-圆角与同心嵌套) | `deriveSkeleton`（`model/skeleton.ts`） | `radius-derive` |
| 间距 / 尺寸 / 字阶 / 行高 / 字距档 | 几何与文字档怎么取 | [structure §6.2–6.3](../language/structure.md#62-间距与基座) · [text §5.1](../language/text.md#51-字号与标题语义) | `deriveSkeleton` | `space-monotonic` · `size-monotonic` · `type-steps` · `type-line-height` · `type-letter-spacing` |
| 阴影几何 `halo_n = 8 × 2^(n−1)`、`offset = halo / 4` | 投影几何怎么取 | [light-shadow §8.2](../language/light-shadow.md#82-场景质感--方向) | `deriveLight` / `solveLight`（`model/light.ts`） | `shadow-levels` |
| 环境遮蔽四档（单层、`offset = 0`） | 遮蔽档怎么取 | [light-shadow §8.3](../language/light-shadow.md#83-框架--浮层环境光遮蔽) | `deriveLight` | `occlusion-levels` |
| 时长 `duration = unit × n`、循环 / 延迟等比 | 四轴的时间值怎么取 | [motion §9.2](../language/motion.md#92-四条轴) | `deriveMotion`（`model/motion.ts`） | `duration-derive` · `duration-floor` · `loop-derive` · `delay-derive` |
| 曲线族 `cubic-bezier(t,…)`，`t = 0.42` | 三条曲线怎么由一个参数派生 | [motion §9.2](../language/motion.md#92-四条轴) | `easingFamily`（`model/motion.ts`） | `easing-family` · `easing-mirror` · `easing-t` |
| stagger `50ms × index` | 编排延迟怎么取 | [motion §9.4](../language/motion.md#94-编排语言) | `deriveMotion` | `delay-derive` |
| 同心 `内半径 = 外半径 − 内衬`、内容避让 `0.3 × 外半径` | 嵌套圆角怎么取 | [structure §6.5](../language/structure.md#65-圆角与同心嵌套) | 无自动派生；按条件人检 | 人检，见 structure §6.7 |
| 状态叠墨固定梯度（浅 8 / 12 / 10 / 4%、深 6 / 10 / 8 / 3%） | 状态覆盖怎么取 | [color §4.4.3](../language/color.md#443-状态色派生) | （3.0 重建）叠墨覆盖层 | 报告类，见 color §4.9 |
| 色轴 10 档（CIE L\* 曲线 + tint 偏色） | 色轴怎么派生 | [color §4.2.6](../language/color.md#426-色轴值域与派生函数) | （3.0 重建）轴派生函数 | — |

> 表中「真源」永远指向设计语言；「实现」指向 core；「检查」是合同 ID。三者不一致按漂移处理：先改设计语言，再改 core，最后重跑 `pnpm core:check` 与 `pnpm core:test`。core 的函数签名与用法见 `core/api`，seed 与产物见 `core/usage`。

## 四、数学取向（我们的数学美感）

> 这一节是**取向记录**，不是公式，也不新增判据。条目都在哲学里持有，这里只按「数学」主题聚拢并给出落点；引用时写原则 ID，不复制正文。

| 取向 | 一句话 | 原则 / 元判据 | 在公式里的体现 |
|---|---|---|---|
| 对称 ≠ 相等 | 两端不能相等时换守恒量，不硬凑同一个数 | P11 / P13 · M4 | 浅深画布乘积守恒；强边界两端 alpha 不同 |
| 守恒替代巧合 | 先找能严格对称的维度，再谈取舍 | P13 · M4 | `border ↔ highlight.ambient` 同角色、镜像墨、alpha 不同 |
| 感知均匀优先 | 感知步长均匀比数值等差更重要 | P16 · 判据 17 | OKLCH 明度分档、APCA Lc 15 倍数目标 |
| 数字要能算回去 | 关键值由约束推导或引权威出处 | P16 · M5 | 所有档位写成 `base × ratio^(n−1)` 一类的表达式 |
| 无档用倍数 | 没有对应档时用已有档的整数倍并登记 | P15 · 判据 11 | 细粒度值是基座倍数，不新开刻度 |
| 物理先于样式 | 2D 画面按 3D 光学关系计算 | P14 · 判据 1 | 光晕几何、受光边由光源角度推出 |
| 归约优先 | 能被下层算出的不留上层 | P17 · 判据 18 | 方向档化为光源角度参数，不另立一套 |
| 两极完整 | 每条变化轴两端齐全、分叉成对 | P11 · 判据 2 | 抬升 / 下沉成对，亮边 / 暗边同源 |

**写法**：新增一条数学取向时，先在哲学里写原则或判据，再在本表加一行「取向 / 一句话 / 原则 ID / 体现」，不在这里定义新规则；没有对应原则的只是偏好，按 M1 缺席检验处理。

## 五、与工程规范的边界

- 本文件是设计侧的**计算合同**：公式去哪查、谁实现、怎么验；不是 core 的实现说明，不写函数体、参数表或 build 步骤。
- core 的 API、seed、产物格式归 `core` 与 `engineering`；两边不互相复制正文。
- DTCG 是 core 的导出能力（`core/usage` §4.2），不是设计语言的内容。
