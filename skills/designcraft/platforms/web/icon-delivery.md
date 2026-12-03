# 图标交付

> 平台：Web
> 适用：图标母版、内联 / symbol 交付、可访问性与尺寸；不写具体图标库的业务图标。

## 母版

- 优先 24×24 网格，内容画在 20×20 活动区，至少留 1px 安全边。
- 需要小尺寸锐利时，16 / 20 / 24 / 32 分别生产；同名同义。
- 描边在 24 网格默认 2px、圆角端点与连接；16 / 24 双母版可用 1.5px。

## 交付

**内联 SVG 优先**

```html
<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
  <path d="..." fill="none" stroke="currentColor" stroke-width="2" />
</svg>
```

- 装饰图标加 `aria-hidden="true"`；表意图标提供可访问名称。
- 颜色用 `currentColor`，跟随文字色与状态色。
- 尺寸由外部类或 `width` / `height` 控制，不在路径里写死。

**symbol 雪碧图**

```html
<svg width="0" height="0" aria-hidden="true">
  <symbol id="icon-search" viewBox="0 0 24 24">
    <path d="..." fill="none" stroke="currentColor" stroke-width="2" />
  </symbol>
</svg>

<svg width="24" height="24" aria-hidden="true">
  <use href="#icon-search" />
</svg>
```

- symbol 适合多图标复用；跨文档引用受限，单文件交付时优先内联。
- 图标字体有渲染与可访问性问题，不作为默认交付方式。

## 可访问性

- 装饰图标不进入可访问名称。
- 表意图标提供可访问名称，或由相邻文字命名。
- 图标按钮本身有可访问名称，图标装饰化。
- 只靠悬停提示不可取：触屏不可达。

## 反例 / 风险

- 用图标字体承载必要图标：加载失败或字体替换时变成空白 / 方框。
- 在 `<use>` 外部用 CSS 改内部路径颜色：跨文档样式不生效。
- 图标尺寸与热区混为一谈：图标 24px 不代表热区足够。
