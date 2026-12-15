import { Box } from '@montage-ui/engine';
import { composeEventHandlers } from '@radix-ui/primitive';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

import useResizeObserver from '../../hooks/internal/use-resize-observer';
import { hapticFeedback } from '../../utils/internal/haptic';
import { FlexBox } from '../flex-box';
import { Typography } from '../typography';

import {
  BOTTOM_NAVIGATION_HIDE_DISTANCE,
  BOTTOM_NAVIGATION_ITEM_NAME,
  BOTTOM_NAVIGATION_NAME,
  BOTTOM_NAVIGATION_SHOW_DISTANCE,
} from './constants';
import {
  BottomNavigationProvider,
  useBottomNavigationContext,
} from './contexts';
import { bottomNavigationItemStyle, bottomNavigationStyle } from './style';

import type { BottomNavigationItemProps, BottomNavigationProps } from './types';
import type {
  DefaultComponentPropsInternal,
  PolymorphicComponentInternal,
  PolymorphicPropsInternal,
} from '@montage-ui/engine';
import type { ElementType, ForwardedRef } from 'react';

const BottomNavigation = forwardRef(
  (
    {
      defaultValue,
      value: valueProp,
      onValueChange,
      scrollBehavior = 'background',
      scrollBehaviorContainer,
      children,
      ...props
    }: DefaultComponentPropsInternal<BottomNavigationProps, 'div'>,
    ref: ForwardedRef<HTMLDivElement>,
  ) => {
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? '',
      onChange: onValueChange,
    });

    const backgroundOnScroll =
      scrollBehavior === 'background' || scrollBehavior === 'all';
    const hideOnScroll = scrollBehavior === 'hide' || scrollBehavior === 'all';

    const [scrollEnd, setScrollEnd] = useState(false);
    const [hidden, setHidden] = useState(false);
    const scrollRef = useRef({ y: 0, direction: 0, distance: 0 });

    const [container, setContainer] = useState<HTMLElement | null>(null);

    // A ref holds its element only after mount and can get another one later,
    // so it is resolved after every render. The same element sets no new state.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
      // oxlint-disable-next-line react-hooks/set-state-in-effect
      setContainer(
        scrollBehaviorContainer && 'current' in scrollBehaviorContainer
          ? scrollBehaviorContainer.current
          : (scrollBehaviorContainer ?? null),
      );
    });

    const handleScroll = useCallback(() => {
      const scrollY = container ? container.scrollTop : window.scrollY;
      const maxScrollY = container
        ? container.scrollHeight - container.clientHeight
        : document.body.clientHeight - window.innerHeight;

      setScrollEnd(maxScrollY <= scrollY);

      if (!hideOnScroll) return;

      const scroll = scrollRef.current;

      // Top, bottom and the overscroll (bounce) range always show the bar.
      if (scrollY <= 0 || scrollY >= maxScrollY) {
        scroll.y = Math.max(0, Math.min(scrollY, maxScrollY));
        scroll.direction = 0;
        scroll.distance = 0;
        setHidden(false);
        return;
      }

      const delta = scrollY - scroll.y;
      scroll.y = scrollY;

      if (delta === 0) return;

      const direction = delta > 0 ? 1 : -1;

      if (direction !== scroll.direction) {
        scroll.direction = direction;
        scroll.distance = 0;
      }

      scroll.distance += Math.abs(delta);

      if (direction > 0 && scroll.distance >= BOTTOM_NAVIGATION_HIDE_DISTANCE) {
        setHidden(true);
      } else if (
        direction < 0 &&
        scroll.distance >= BOTTOM_NAVIGATION_SHOW_DISTANCE
      ) {
        setHidden(false);
      }
    }, [container, hideOnScroll]);

    const scrollBehaviorEnabled = scrollBehavior !== 'none';

    useEffect(() => {
      if (!scrollBehaviorEnabled) return;

      const target = container ?? window;

      scrollRef.current = {
        y: container ? container.scrollTop : window.scrollY,
        direction: 0,
        distance: 0,
      };
      // Syncs with the scroll position the container already has.
      // oxlint-disable-next-line react-hooks/set-state-in-effect
      handleScroll();
      target.addEventListener('scroll', handleScroll);
      window.addEventListener('gesturechange', handleScroll);

      return () => {
        target.removeEventListener('scroll', handleScroll);
        window.removeEventListener('gesturechange', handleScroll);
      };
    }, [scrollBehaviorEnabled, container, handleScroll]);

    // Without a container the page scrolls, so the body is the one to watch.
    const resizeTarget =
      container ?? (typeof document === 'undefined' ? null : document.body);

    useResizeObserver(
      scrollBehaviorEnabled ? resizeTarget : null,
      handleScroll,
    );

    // Switching tabs starts from the visible state.
    useEffect(() => {
      scrollRef.current.direction = 0;
      scrollRef.current.distance = 0;
      // oxlint-disable-next-line react-hooks/set-state-in-effect
      setHidden(false);
    }, [value]);

    return (
      <BottomNavigationProvider value={value} onValueChange={setValue}>
        <FlexBox
          ref={ref}
          alignItems="center"
          {...props}
          data-component="bottom-navigation"
          data-scroll-end={backgroundOnScroll && scrollEnd}
          data-hidden={hideOnScroll && hidden}
          sx={[bottomNavigationStyle, props.sx]}
        >
          {children}
        </FlexBox>
      </BottomNavigationProvider>
    );
  },
);

BottomNavigation.displayName = BOTTOM_NAVIGATION_NAME;

const BottomNavigationItem = forwardRef<any, BottomNavigationItemProps>(
  <T extends ElementType = 'button'>(
    {
      label,
      value,
      icon,
      activeIcon,
      as,
      ...props
    }: PolymorphicPropsInternal<BottomNavigationItemProps, T>,
    ref: ForwardedRef<T>,
  ) => {
    const id = useId();
    const context = useBottomNavigationContext(BOTTOM_NAVIGATION_ITEM_NAME);

    const isActive = context.value === value;
    const currentIcon = isActive ? (activeIcon ?? icon) : icon;

    return (
      <FlexBox
        as={as || 'button'}
        ref={ref}
        {...props}
        flex="1 1 0"
        gap="2px"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        data-component="bottom-navigation-item"
        aria-current={isActive ? 'page' : undefined}
        aria-labelledby={id}
        sx={[bottomNavigationItemStyle, props.sx]}
        onClick={composeEventHandlers(props.onClick, () => {
          context.onValueChange(value);

          if (value !== context.value) {
            hapticFeedback();
          }
        })}
      >
        {Boolean(currentIcon) && (
          <Box as="span" data-role="bottom-navigation-item-icon">
            {currentIcon}
          </Box>
        )}
        {Boolean(label) && (
          <Typography variant="caption2" weight="medium" id={id}>
            {label}
          </Typography>
        )}
      </FlexBox>
    );
  },
) as PolymorphicComponentInternal<BottomNavigationItemProps, 'button'>;

BottomNavigationItem.displayName = BOTTOM_NAVIGATION_ITEM_NAME;

export { BottomNavigation, BottomNavigationItem };

export type { BottomNavigationProps, BottomNavigationItemProps };
