---
description: Page skeleton, which layout component to use, spacing, and responsive methods
keywords: 레이아웃, 페이지 구조, 페이지 골격, 간격, 여백, 반응형, responsive, breakpoint, 브레이크포인트, page layout
---

# Layout

## Page skeleton

```tsx
import { Box, FlexBox, containerStyle } from '@montage-ui/core';

<FlexBox flexDirection="column" sx={{ minHeight: '100dvh' }}>
  <Box as="header" sx={containerStyle(true)}>
    …
  </Box>
  <Box as="main" sx={containerStyle(true)}>
    …
  </Box>
  <Box as="footer" sx={containerStyle(true)}>
    …
  </Box>
</FlexBox>;
```

`montage utility containerStyle` has the details of the container.

## Which layout component

| Purpose                           | Use                 |
| --------------------------------- | ------------------- |
| Layout in one direction           | `FlexBox`           |
| 12-column grid                    | `Grid` + `GridItem` |
| Page container                    | `containerStyle()`  |
| A wrapper that only needs styling | `Box`               |

## Spacing

Spacing is written in px. Do not use spacing tokens.

When you implement a Figma design, use the values in Figma. Otherwise:

| Between                    | Gap         |
| -------------------------- | ----------- |
| Components                 | 12px, 16px  |
| Sections                   | 24px – 32px |
| Sections at the page level | 40px – 48px |

Set it with the `gap` prop of `FlexBox`, or `padding` / `margin` in `sx`.

These components respond to pointer and focus beyond their visual bounds, so leave a little more room around them: `TextButton`, `IconButton` (variants `background` and `normal`), `ListCell`, `RadioGroupItem`, `Checkbox`, `AvatarButton`, `ToggleIcon`.

## Responsive

Pick the method by what changes.

| What changes         | Method                                           |
| -------------------- | ------------------------------------------------ |
| Props of a component | Responsive props, e.g. `sm={{ size: 'large' }}`  |
| Custom CSS           | `respondTo` / `respondDown` (`montage utility Media`) |
| What is rendered     | `useMediaQuery`                                  |

Write the mobile size first and override it with `sm`, `md`, `lg`, `xl`. Most pages only need `sm`.

## Splitting files

Do not render a whole page in one file. Split it into components.
