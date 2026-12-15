import { Box } from '@montage-ui/engine';
import { composeEventHandlers } from '@radix-ui/primitive';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import * as RovingFocusGroup from '@radix-ui/react-roving-focus';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { usePrevious } from '@radix-ui/react-use-previous';
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

import useResizeObserver from '../../hooks/internal/use-resize-observer';
import { useInheritedSize } from '../../hooks/internal/use-slot-defaults';
import { calculateAnimationStyle } from '../../utils/internal/animation';
import { FlexBox } from '../flex-box';
import { VirtualCheckboxInput } from '../virtual-input';

import {
  SEGMENTED_CONTROL_ITEM_NAME,
  SEGMENTED_CONTROL_NAME,
} from './constants';
import {
  SegmentedControlProvider,
  useSegmentedControlContext,
} from './contexts';
import {
  motionThumbStyle,
  segmentedControlItemStyle,
  segmentedControlStyle,
} from './style';

import type { SegmentedControlItemProps, SegmentedControlProps } from './types';
import type {
  DefaultComponentPropsInternal,
  PolymorphicComponentInternal,
  PolymorphicPropsInternal,
} from '@montage-ui/engine';
import type {
  CSSProperties,
  ComponentRef,
  ElementType,
  ForwardedRef,
} from 'react';

const ARROW_KEYS = ['ArrowLeft', 'ArrowRight'];

const SegmentedControl = forwardRef<
  HTMLDivElement,
  DefaultComponentPropsInternal<SegmentedControlProps, 'div'>
>(
  (
    {
      defaultValue,
      value: valueProp,
      onValueChange,
      children,
      size: originSize,
      iconOnly,
      name,
      xs,
      sm,
      md,
      lg,
      xl,
      ...props
    },
    ref,
  ) => {
    const { size: inheritedSize, responsive } = useInheritedSize(
      'SegmentedControl',
      originSize,
      { xs, sm, md, lg, xl },
    );
    const size = inheritedSize ?? 'medium';

    const [node, setNode] = useState<HTMLDivElement | null>(null);
    const composedRefs = useComposedRefs<HTMLDivElement>(ref, setNode);

    const motionThumbRef = useRef<HTMLDivElement | null>(null);

    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? '',
      onChange: onValueChange,
    });

    const prevValue = usePrevious(value);
    const isValueChanged = prevValue !== value;

    const [motionStyleProperties, setMotionStyleProperties] =
      useState<CSSProperties>({});

    const handleResize = useCallback(() => {
      const parentElement = node;
      const targetElement = motionThumbRef.current;

      const currentElement = parentElement?.querySelector<HTMLDivElement>(
        `[data-component="segmented-control-item"][data-value="${prevValue}"]`,
      );
      const nextElement = parentElement?.querySelector<HTMLDivElement>(
        `[data-component="segmented-control-item"][data-value="${value}"]`,
      );

      if (!parentElement || !targetElement || !nextElement) {
        setMotionStyleProperties((prev) => ({ ...prev, display: 'none' }));
        return;
      }

      setMotionStyleProperties({
        ...calculateAnimationStyle(nextElement, parentElement),
        ...(isValueChanged
          ? {
              transitionProperty: 'inset',
              transitionDuration: '500ms',
              transitionTimingFunction: 'cubic-bezier(0.25, 1.25, 0.4, 0.99)',
            }
          : {}),
      });

      nextElement.removeAttribute('data-ssr-motion');

      requestAnimationFrame(() => {
        currentElement?.removeAttribute('data-ssr-motion');
      });
    }, [node, value, isValueChanged, prevValue]);

    useResizeObserver(node, handleResize);

    // Adding or removing an item resizes the others, not the control itself.
    useEffect(() => {
      if (!node || typeof MutationObserver === 'undefined') {
        return;
      }

      const observer = new MutationObserver(handleResize);

      observer.observe(node, { childList: true, subtree: true });

      return () => observer.disconnect();
    }, [node, handleResize]);

    const initialValueStateRef = useRef(value);

    useEffect(() => {
      const form = node?.closest('form');

      if (form) {
        const reset = () => setValue(initialValueStateRef.current);
        form.addEventListener('reset', reset);
        return () => form.removeEventListener('reset', reset);
      }
    }, [node, setValue]);

    return (
      <SegmentedControlProvider
        value={value}
        onValueChange={setValue}
        size={size}
        name={name}
        iconOnly={iconOnly}
        responsive={responsive}
      >
        <RovingFocusGroup.Root asChild orientation="horizontal" loop dir="ltr">
          <FlexBox
            ref={composedRefs}
            alignItems="stretch"
            role="radiogroup"
            {...props}
            data-component="segmented-control"
            sx={[
              segmentedControlStyle({ iconOnly, size, ...responsive }),
              props.sx,
            ]}
          >
            <Box
              ref={motionThumbRef}
              sx={motionThumbStyle}
              style={motionStyleProperties}
              data-role="segmented-control-motion"
            />

            {children}
          </FlexBox>
        </RovingFocusGroup.Root>
      </SegmentedControlProvider>
    );
  },
);

SegmentedControl.displayName = SEGMENTED_CONTROL_NAME;

const SegmentedControlItem = forwardRef<any, SegmentedControlItemProps>(
  <T extends ElementType = 'label'>(
    {
      children,
      value,
      disabled,
      leadingIcon,
      as,
      ...props
    }: PolymorphicPropsInternal<SegmentedControlItemProps, T>,
    forwardedRef: ForwardedRef<T>,
  ) => {
    const id = useId();

    const [node, setNode] = useState<ComponentRef<T> | null>(null);
    const composedRefs = useComposedRefs(
      forwardedRef,
      setNode as ForwardedRef<T>,
    );

    const { size, iconOnly, responsive, name, ...context } =
      useSegmentedControlContext(SEGMENTED_CONTROL_ITEM_NAME);

    const active = context.value === value;
    const isArrowKeyPressedRef = useRef(false);

    const isFormControl = node
      ? Boolean((node as unknown as HTMLElement).closest('form'))
      : true;

    useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (ARROW_KEYS.includes(event.key)) {
          isArrowKeyPressedRef.current = true;
        }
      };

      const handleKeyUp = () => (isArrowKeyPressedRef.current = false);
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('keyup', handleKeyUp);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('keyup', handleKeyUp);
      };
    }, []);

    return (
      <RovingFocusGroup.Item asChild focusable={!disabled} active={active}>
        <FlexBox
          as={(as || 'label') as T}
          ref={composedRefs}
          flex="1 1 0"
          alignItems="center"
          justifyContent="center"
          data-value={value}
          role="radio"
          aria-disabled={disabled}
          aria-checked={active}
          aria-labelledby={iconOnly ? undefined : id}
          {...props}
          disabled={disabled}
          data-component="segmented-control-item"
          data-active={active}
          data-ssr-motion={active}
          sx={[
            segmentedControlItemStyle({
              iconOnly,
              size,
              active,
              disabled,
              ...responsive,
            }),
            props.sx,
          ]}
          onKeyDown={composeEventHandlers(props.onKeyDown, (event) => {
            if (disabled) return;

            if (event.key === 'Enter') event.preventDefault();
          })}
          onClick={composeEventHandlers(props.onClick, () => {
            if (disabled) return;

            context.onValueChange(value);
          })}
          onFocus={composeEventHandlers(props.onFocus, (e) => {
            if (disabled) return;

            if (isArrowKeyPressedRef.current) {
              (e.currentTarget as HTMLElement).click();
            }
          })}
        >
          {iconOnly ? (
            <>
              {children}
              {isFormControl && (
                <VirtualCheckboxInput
                  type="radio"
                  name={name}
                  value={value}
                  checked={active}
                  disabled={disabled}
                />
              )}
            </>
          ) : (
            <>
              {leadingIcon}

              <span
                data-role="segmented-control-item-text"
                aria-selected={active}
                aria-disabled={disabled}
                id={id}
              >
                {isFormControl && (
                  <VirtualCheckboxInput
                    type="radio"
                    name={name}
                    value={value}
                    checked={active}
                    disabled={disabled}
                  />
                )}
                {children}
              </span>
            </>
          )}
        </FlexBox>
      </RovingFocusGroup.Item>
    );
  },
) as PolymorphicComponentInternal<SegmentedControlItemProps, 'label'>;

SegmentedControlItem.displayName = SEGMENTED_CONTROL_ITEM_NAME;

export { SegmentedControl, SegmentedControlItem };

export type { SegmentedControlProps, SegmentedControlItemProps };
