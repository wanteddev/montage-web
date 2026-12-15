import type { WithSxProps } from '@montage-ui/engine';
import type { ReactNode, RefObject } from 'react';

export type BottomNavigationProps = WithSxProps<{
  /** The default value of the bottom navigation. */
  defaultValue?: string;
  /** The value of the bottom navigation. */
  value?: string;
  /** Callback function when the value changes. */
  onValueChange?: (value: string) => void;
  /**
   * How the bar reacts to the page scroll.
   * - `none`: The bar does not react.
   * - `background`: The background and the divider disappear at the bottom of the page.
   * - `hide`: The bar slides out of view while the page scrolls down and comes back when it scrolls up. It always shows at the top and the bottom of the page, and after the value changes.
   * - `all`: Both `background` and `hide`.
   * @default 'background'
   */
  scrollBehavior?: 'none' | 'background' | 'hide' | 'all';
  /**
   * The scrolling element that `scrollBehavior` follows. Pass the element or its ref.
   * @default window
   */
  scrollBehaviorContainer?: HTMLElement | RefObject<HTMLElement | null> | null;
  /** The content of the bottom navigation. Use `BottomNavigationItem` components as the children. */
  children?: ReactNode;
}>;

export type BottomNavigationItemProps = WithSxProps<{
  /** The label of the bottom navigation item. */
  label?: ReactNode;
  /** The icon of the bottom navigation item. */
  icon?: ReactNode;
  /** The icon shown while the item is active. Falls back to `icon`. */
  activeIcon?: ReactNode;
  /** Use `label`, `icon` instead of `children`. */
  children?: ReactNode;
  /** The value of the bottom navigation item. */
  value: string;
}>;
