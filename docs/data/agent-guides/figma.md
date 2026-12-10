---
description: Rules that apply when implementing a Figma design
keywords: 피그마, 디자인 구현, 시안, design to code, 불투명도, opacity
---

# Implementing a Figma design

## Spacing

Use the spacing values in Figma as they are. The default gaps in `montage docs layout` are for pages without a design.

## Opacity

- When Figma gives an opacity that is not a `theme.opacity[N]` key, write the number (`opacity: 0.07`).
- When Figma draws the opacity as a colored layer over the element, the element itself must not fade. Draw the layer with `::before` or `::after` so the content stays opaque. If the parent has a border radius, give the pseudo-element `border-radius: inherit`, or the layer overflows the corners.

```ts
import { css } from '@montage-ui/core';

import type { Theme } from '@montage-ui/core';

export const overlayStyle = (theme: Theme) => css`
  position: relative;
  border-radius: 12px;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    background-color: ${theme.semantic.surface.neutral.secondary};
    opacity: ${theme.opacity[8]};
  }
`;
```

## Components and icons

- Map each Figma component to its Montage component and read its props with `montage component <Name>` before you set them.
- Find an icon by meaning with `montage icon <words>` before you export it from Figma.
- The Wanted logo comes from `montage brand`, and the symbol mark alone from `montage icon symbol`.
