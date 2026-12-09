---
description: sx and style files, conditional styles, colors, opacity, shadows, and typography
keywords: 스타일, 스타일링, sx, 색상, 컬러, 그림자, shadow, 타이포그래피, typography, 불투명도, opacity, 조건부 스타일
---

# Styling

## Props first

Use the props a component has (`size`, `color`, `variant`) before `sx`. Use `sx` when no prop covers it. Do not replace a prop with custom styles.

```tsx
// Use the props.
<FlexBox flexDirection="column" gap="12px" alignItems="center">
  <Typography>Content</Typography>
</FlexBox>

// Avoid: the same thing written as custom styles.
<FlexBox sx={{ flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
  <Typography>Content</Typography>
</FlexBox>
```

## Where styles go

| Length          | Place                         |
| --------------- | ----------------------------- |
| 1 – 3 lines     | Inline in the `sx` prop       |
| 4 lines or more | A `style.ts` next to the file |

A function passed to `sx` receives the theme. Pass the style function itself, not `wrapperStyle(theme)`.

## Conditional styles

```tsx
// style.ts
import { css } from '@montage-ui/core';

import type { Theme } from '@montage-ui/core';

export const buttonStyle = (isActive: boolean) => (theme: Theme) => css`
  color: ${isActive
    ? theme.semantic.foreground.brand.primary
    : theme.semantic.foreground.neutral.tertiary};
`;

// index.tsx
<Box sx={buttonStyle(isActive)} />;
```

## Colors

Use a semantic token, not a hex value. Read it from the theme in an `sx` callback, or use the CSS variable where there is no theme object. Fall back to an atomic color only when no semantic role fits. `montage token` lists the roles and `montage token <path>` the values.

## Opacity

A theme color is a CSS variable, so appending a hex alpha to it does not work. Use `addOpacity` with `theme.opacity[N]`.

```ts
import { addOpacity, css } from '@montage-ui/core';

import type { Theme } from '@montage-ui/core';

export const wrapperStyle = (theme: Theme) => css`
  background-color: ${addOpacity(
    theme.semantic.surface.brand.primary,
    theme.opacity[5],
  )};
`;
```

`montage token opacity` lists the keys.

## Shadows and typography

- Shadows: `theme.semantic.elevation.shadow.normal.*` (`montage token semantic.elevation`).
- Text: the `Typography` component or the `typographyStyle` utility. `montage component Typography` has the size of each variant.

## ScrollArea with rounded corners

When a `ScrollArea` has a border radius, keep each scrollbar inside the corners:

```css
[data-role='scroll-area-vertical-bar'] [data-role='scroll-area-bar-wrapper'] {
  padding-block: <radius>;
}

[data-role='scroll-area-horizontal-bar'] [data-role='scroll-area-bar-wrapper'] {
  padding-inline: <radius>;
}
```
