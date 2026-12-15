import { css } from '@montage-ui/engine';

import { BOTTOM_NAVIGATION_ICON_SPRING_EASING } from './constants';

import type { Theme } from '@montage-ui/engine';

export const bottomNavigationStyle = (theme: Theme) => css`
  ${theme.semantic.platform.ios.navigation}
  border-style: solid;
  border-top-width: 1px;
  border-color: ${theme.semantic.line.neutral.tertiary};
  height: 56px;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);

  &[data-scroll-end='true'] {
    border-color: transparent;
    background-color: transparent;
    backdrop-filter: none;
  }

  /* Keyboard and screen reader focus brings the bar back. */
  &[data-hidden='true']:not(:has(:focus-visible)) {
    transform: translateY(calc(100% + env(safe-area-inset-bottom, 0px)));
  }
`;

export const bottomNavigationItemStyle = (theme: Theme) => css`
  color: ${theme.semantic.foreground.neutral.secondary};
  padding: 9px 0px;
  background-color: transparent;
  font-size: 24px;
  transition: color 0.18s ease-out;

  &[aria-current='page'] {
    color: ${theme.semantic.foreground.neutral.primary};
  }

  & > [data-role='bottom-navigation-item-icon'] {
    display: inline-flex;
    transform-origin: center;
    transition: transform 0.6s ${BOTTOM_NAVIGATION_ICON_SPRING_EASING};
  }

  &:active > [data-role='bottom-navigation-item-icon'] {
    transform: scaleX(0.935);
    transition: transform 0.18s ease-out;
  }
`;
