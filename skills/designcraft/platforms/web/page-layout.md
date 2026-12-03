# 页面壳与滚动

> 平台：Web
> 适用：应用页的骨架、滚动归属、固定区域与安全区；不写具体业务页面。

## 骨架

```html
<div class="app-page">
  <header class="app-nav">...</header>
  <main class="app-scroll">
    <div class="app-wrap">...</div>
  </main>
  <nav class="app-tabbar">...</nav>
</div>
```

```css
.app-page {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  min-height: 100dvh;
  background: var(--canvas);
}

.app-nav {
  position: sticky;
  inset-block-start: 0;
  z-index: 10;
}

.app-scroll {
  overflow: auto;
  min-block-size: 0;
}

.app-wrap {
  width: min(100% - 2rem, 60rem);
  margin-inline: auto;
}
```

- **只有主内容区滚动**：`main` 是唯一滚动容器，页面本身不滚。
- **常驻区域在滚动容器外**：导航与底栏不随内容滚动。
- **内容最大宽**放在 `app-wrap`，导航与底栏通栏。

## 安全区

```css
.app-tabbar {
  padding-block-end: max(env(safe-area-inset-bottom), 0.5rem);
}
```

- 安全区由宿主环境提供，页面只消费，不写死设备数值。
- 无底栏的页面在内容末尾加安全区占位，不用空白元素假装底栏。

## 反例 / 风险

- 页面与内容区同时滚动：移动端出现双层滚动与回弹。
- 导航放进滚动容器：滚动后导航消失。
- 给内容区设固定高度：内容不足一屏时底栏浮在中间，内容过长时被裁切。
- 只用 `100vh`：移动端地址栏收起时底部被裁；优先 `100dvh`。
