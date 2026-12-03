# 状态原语

> 平台：Web
> 适用：交互态、数据态、异步态的 HTML / CSS / ARIA 实现与反例；不写具体业务状态机。

## 交互态

**hover 只在有指针悬停能力的设备上出现**

```css
@media (hover: hover) and (pointer: fine) {
  .button:hover {
    background: var(--button-hover);
  }
}
```

**focus 用 `:focus-visible` 做主指示**

```css
.button:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
```

- 不要用 `outline: none` 去掉焦点而没有替代；强制颜色模式下让系统替换颜色。
- 文本输入被点击后也可能匹配 `:focus-visible`，不要把它当「仅键盘」开关。

**反例 / 风险**

- 触控设备上依赖 hover 表达选中。
- 用边框或投影冒充焦点，键盘用户看不出当前位置。

## 数据态

| 语义 | Web 原语 | 注意 |
|---|---|---|
| 当前页面 / 位置 | `aria-current="page"` / `"step"` / `"location"` | 一个容器内通常只有一个 |
| 选中项 | `aria-selected` | 只在 tabs、listbox、grid 等复合控件内使用 |
| 切换按钮 | `aria-pressed` | 与「选中」不同：按钮不进入选择集合 |
| 勾选 | `checked` / `aria-checked` | checkbox 支持半选；radio 没有半选 |
| 展开 | `aria-expanded` | 与内容可见性同步 |
| 禁用 | `disabled` / `aria-disabled="true"` | `aria-disabled` 不改变可聚焦性，需要手动阻断行为 |
| 错误 | `aria-invalid="true"` + `aria-describedby` | 只改边框颜色不够 |
| 只读 | `readonly` | 可聚焦、可读、不可改 |
| 加载 | `aria-busy="true"` | 按钮加载后阻断重复提交 |
| 状态消息 | `role="status"` / `role="alert"` | `status` 不打断，`alert` 立即播报 |

**禁用不要整块降透明度**

```css
.button:disabled {
  color: var(--ink-disabled);
  background: var(--surface-disabled);
}
```

**提交按钮优先不禁用**

保持可点，提交时给行内错误与摘要；禁用后用户不知道为什么不能点。

## 系统偏好

```css
@media (prefers-reduced-motion: reduce) {
  .animated {
    animation: none;
    transition: none;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .glass {
    background: var(--surface-solid);
    backdrop-filter: none;
  }
}

@media (prefers-contrast: more) {
  .button {
    border-color: currentColor;
  }
}

@media (forced-colors: active) {
  .card {
    border: 1px solid CanvasText;
  }
}
```

**反例 / 风险**

- 只处理 `prefers-reduced-motion`，不处理强制颜色与减少透明。
- 在强制颜色下覆盖系统颜色，导致用户的高对比方案失效。
