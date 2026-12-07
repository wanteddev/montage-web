import { BottomNavigation, BottomNavigationItem, Box } from '@montage-ui/core';
import {
  IconNavigationCareer,
  IconNavigationMypage,
  IconNavigationRecruit,
  IconNavigationSocial,
} from '@montage-ui/icon';
import { forwardRef } from 'react';

import {
  bottomNavigationItemStyle,
  bottomNavigationStyle,
  bottomNavigationWrapperStyle,
} from './style';

import type { DefaultComponentProps } from '@montage-ui/engine';

/**
 * A presentational bottom tab bar for mobile. It renders UI only.
 *
 * @remarks
 * - Use it for a demo, sandbox, story or visual preview that needs a
 *   realistic wanted.co.kr layout.
 * - Do not use it in production. It takes no behavior props (no `onClick`, no
 *   routing, no state). For product code, copy its structure and rebuild it
 *   with your own data, links and handlers on `@montage-ui/core` primitives.
 * - It is meant for viewports below the `sm` breakpoint and does not hide
 *   itself on larger ones. Wrap it when the page also renders `NavBar`.
 *
 * @example
 * ```tsx
 * import { BottomTabBar, Footer, NavBar } from '@montage-ui/dummy';
 *
 * <>
 *   <NavBar />
 *   <main>{children}</main>
 *   <Footer />
 *   <BottomTabBar />
 * </>
 * ```
 */
const BottomTabBar = forwardRef<
  HTMLDivElement,
  DefaultComponentProps<{}, 'div'>
>((props, ref) => {
  return (
    <Box {...props} sx={[bottomNavigationWrapperStyle, props.sx]} ref={ref}>
      <BottomNavigation
        value=""
        sx={bottomNavigationStyle}
        aria-label="하단 네비게이션"
        role="navigation"
      >
        <BottomNavigationItem
          value="recruit"
          sx={bottomNavigationItemStyle}
          icon={<IconNavigationRecruit />}
          label="채용"
        />
        <BottomNavigationItem
          value="event"
          sx={bottomNavigationItemStyle}
          icon={<IconNavigationCareer />}
          label="교육•이벤트"
        />
        <BottomNavigationItem
          value="social"
          sx={bottomNavigationItemStyle}
          icon={<IconNavigationSocial />}
          label="소셜"
        />
        <BottomNavigationItem
          value="mywanted"
          sx={bottomNavigationItemStyle}
          icon={<IconNavigationMypage />}
          label="MY 원티드"
        />
      </BottomNavigation>
    </Box>
  );
});

BottomTabBar.displayName = 'BottomTabBar';

export { BottomTabBar };
