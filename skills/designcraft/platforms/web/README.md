# Web 实现指南

> 平台：Web
> 适用：把平台中立的设计知识落到 HTML / CSS / ARIA 的落地约束与反例；只写设计落地所需的最小示例，不写具体实现与框架用法。

## 范围

| 文件 | 回答什么 |
|---|---|
| [units-and-breakpoints](units-and-breakpoints.md) | 设计档位怎样落到 px / rem / 媒体查询 |
| [page-layout](page-layout.md) | 页面壳、滚动归属、固定区域与安全区 |
| [state-primitives](state-primitives.md) | 交互态、数据态、异步态的 Web 原语与强制颜色 |
| [scaled-containers](scaled-containers.md) | 容器缩放、裁剪、反向缩放与时序 |
| [icon-delivery](icon-delivery.md) | 图标母版、内联 / symbol 交付与可访问性 |

## 规则

- 设计判断先回 `docs/`；这里只回答「Web 上怎么实现」，不重新定义设计原则。
- 代码保持最小可复现：原生 HTML / CSS / ARIA 优先，不引入框架、业务字段或私有依赖。
- 每篇只写一个主题；反例与代价写在同一篇，不复制设计语言正文。
