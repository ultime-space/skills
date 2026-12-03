# 单位与断点

> 平台：Web
> 适用：把设计档位落到 px / rem / 媒体查询；不涉及具体业务布局。

## 基准

- 设计档位用 px 表述，实现统一用 rem：默认 `1rem = 16px`。
- 边界、光影、发丝线仍用 px；它们不随根字号缩放。
- 用户放大字号时，rem 跟随根字号，px 不跟随；正文与间距优先 rem。

```css
:root {
  font-size: 16px;
}

.card {
  padding: 1rem;        /* 16px 档 */
  border-radius: 0.75rem;
  border: 1px solid;    /* 边界保留 px */
}
```

**反例 / 风险**

- 全站写 px：用户放大字号时版式不跟随。
- 为适配不同屏幕改根字号：会同时放大所有 rem，破坏档位关系。

## 断点

- 断点用 px 或 em 都可以；媒体查询里的 `em` / `rem` 按浏览器初始字号计算，不跟随页面根字号。
- 需要可预测时用 px 断点；需要跟随用户默认字号时用 em。
- 断点只做参考，换行优先由内容与容器宽度决定。

```css
@media (min-width: 48em) {
  .layout {
    grid-template-columns: 16rem minmax(0, 1fr);
  }
}
```

**反例 / 风险**

- 按断点切换密度：旋转屏幕或窗口跨过断点时布局跳变。
- 把断点当容器查询：组件在窄容器里仍然按视口断点排版。

## 容器查询

组件级适配优先用容器查询，不依赖视口：

```css
.card-list {
  container-type: inline-size;
}

@container (min-width: 32rem) {
  .card {
    grid-template-columns: 8rem minmax(0, 1fr);
  }
}
```
