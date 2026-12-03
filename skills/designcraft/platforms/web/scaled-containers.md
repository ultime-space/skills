# 缩放容器

> 平台：Web
> 适用：容器展开 / 收起 / 变形时的分层、裁剪、反向缩放与时序；不写具体产品交互。

## 分层

壳与内容分开：壳负责裁剪与圆角，内容负责可读尺寸。

```html
<div class="shell">
  <div class="shell__content">...</div>
</div>
```

```css
.shell {
  overflow: hidden;
  border-radius: 1rem;
  clip-path: inset(0 round 1rem);
}

.shell__content {
  transform: scale(var(--scale, 1));
  transform-origin: top center;
}
```

- **裁剪边界不能依赖内容盒被缩放**：缩放内容不会改变壳的几何。
- 裁剪区里有可聚焦元素时，用可滚动裁剪，不用只裁不滚的方案，避免焦点跑到看不见的位置。

## 反向缩放

内容需要保持可读尺寸时，对内容做反向缩放：

```css
.shell__content {
  transform: scale(calc(1 / var(--scale, 1)));
  transform-origin: top center;
}
```

- 反向缩放只用于内容层；壳、圆角、描边不参与。
- 缩放倍率接近 1 时不必反向缩放，避免无意义的合成层。

## 时序

- 退场内容先消失，容器后收束；进场容器先展开，内容随边界露出。
- 两份内容交接（列表项展开成详情）才用淡入淡出。
- 遮罩独立计时，只做透明度，不与内容共用同一条过渡。

```css
.shell {
  transition: transform 240ms cubic-bezier(0.2, 0, 0, 1);
}

.shell__content {
  transition: opacity 160ms linear;
}
```

## 反例 / 风险

- 圆角、阴影、描边画在缩放层里：缩放后圆角变椭圆、描边变粗。
- 内容参与缩放：文字变小、栅格被放大、边缘发虚。
- 过渡同时作用在宽高与位移上：触发布局重排，动画期间掉帧。
- 键盘焦点落在被裁掉的区域：用户看不到焦点。
