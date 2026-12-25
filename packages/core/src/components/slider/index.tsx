import { Box, type DefaultComponentPropsInternal } from '@montage-ui/engine';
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

import { FlexBox } from '../flex-box';
import { Typography } from '../typography';
import { VirtualValueInput } from '../virtual-input';

import {
  clamp,
  convertValueToPercentage,
  getClosestThumbIndex,
  linearScale,
} from './helpers';
import {
  sliderProgressRangeStyle,
  sliderProgressStyle,
  sliderProgressWrapperStyle,
  sliderThumbInteractionStyle,
  sliderThumbStyle,
} from './style';

import type {
  SliderLabelProps,
  SliderProps,
  SliderThumbProps,
  SliderTitleProps,
} from './types';
import type { PointerEvent, ReactNode } from 'react';

const PAGE_KEYS = ['PageUp', 'PageDown'];
const ARROW_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];

const Slider = forwardRef<
  HTMLSpanElement,
  DefaultComponentPropsInternal<SliderProps, 'span'>
>(
  (
    {
      title,
      label,
      min = 0,
      max = 100,
      step = 1,
      minStepBetweenThumbs = 0,
      defaultValue = [min],
      disableSwapThumbs = false,
      value,
      onValueChange,
      onValueChangeComplete,
      disabled,
      name,
      onPointerDown,
      onPointerUp,
      onPointerMove,
      onPointerCancel,
      onKeyDown,
      // oxlint-disable-next-line @typescript-eslint/no-unused-vars
      onChange: _,
      ...props
    },
    forwardedRef,
  ) => {
    const labelId = useId();
    const thumbRefs = useRef<Set<HTMLSpanElement>>(new Set());
    const currentFocusedIndex = useRef(0);
    const rect = useRef<DOMRect | undefined>(undefined);
    const activePointerId = useRef<number | null>(null);
    const [node, setNode] = useState<HTMLSpanElement | null>(null);

    const [values = [], setValues] = useControllableState({
      prop: value,
      defaultProp: defaultValue,
      onChange: (v) => {
        [...thumbRefs.current][currentFocusedIndex.current]?.focus();
        onValueChange?.(v);
      },
    });

    const slideStartValues = useRef(values);

    /**
     * `values` is a render closure, and a fast drag lands several moves — and
     * its release — inside one batch, before React re-renders. Every one of
     * those would compute from, and compare against, the values the drag
     * started at. This ref carries what was last committed so each step sees
     * the one before it.
     */
    const committedValues = useRef(values);

    const handleValueChange = useCallback(
      (nextValue: number, index: number, isCompleted = false) => {
        const decimalCount = nextValue.toString().split('.')[1]?.length ?? 0;
        const snapToStep =
          Math.round(
            Math.round(((nextValue - min) / step) * step + min) *
              Math.pow(10, decimalCount),
          ) / Math.pow(10, decimalCount);

        const calculatedNextValue = clamp(snapToStep, [min, max]);

        const prevValues = committedValues.current;

        const nextValues = [
          ...prevValues.slice(0, index),
          calculatedNextValue,
          ...prevValues.slice(index + 1),
        ];

        const stepsBetweenValue = Math.min(
          ...nextValues.slice(0, -1).map((v, i) => nextValues[i + 1]! - v),
        );

        if (
          (disableSwapThumbs && stepsBetweenValue < minStepBetweenThumbs) ||
          (minStepBetweenThumbs > 0 && stepsBetweenValue < minStepBetweenThumbs)
        ) {
          return;
        }

        const sortedNextValues = [...nextValues].sort((a, b) => a - b);

        /**
         * `indexOf` resolves to the leftmost slot when thumbs share a value,
         * which would hand the focus over to a thumb the user never touched.
         * Keep the dragged thumb where it is unless sorting actually moved it.
         */
        currentFocusedIndex.current =
          sortedNextValues[index] === calculatedNextValue
            ? index
            : sortedNextValues.indexOf(calculatedNextValue);

        if (sortedNextValues.toString() === prevValues.toString()) {
          return;
        }

        committedValues.current = sortedNextValues;

        if (isCompleted) {
          onValueChangeComplete?.(sortedNextValues);
        }

        setValues(sortedNextValues);
      },
      [
        max,
        min,
        onValueChangeComplete,
        setValues,
        step,
        minStepBetweenThumbs,
        disableSwapThumbs,
      ],
    );

    const getValueFromPointer = (pointerPosition: number) => {
      if (!node) {
        return;
      }

      const newRect = rect.current || node.getBoundingClientRect();
      const cb = linearScale([0, newRect.width], [min, max]);

      rect.current = newRect;
      return cb(pointerPosition - newRect.left);
    };

    /**
     * A touch gesture can be taken away at any moment — a system swipe, an
     * incoming call — and `pointercancel` is the only notice we get. Treat it
     * exactly like a release so the values the user already dragged to are
     * reported and the cached rect cannot leak into the next drag.
     */
    const endSlide = (event: PointerEvent<HTMLElement>) => {
      if (activePointerId.current !== event.pointerId) return;

      const target = event.target as HTMLElement;
      if (target.hasPointerCapture(event.pointerId)) {
        target.releasePointerCapture(event.pointerId);
      }

      activePointerId.current = null;
      rect.current = undefined;

      /**
       * Comparing a single index misses changes whenever thumbs end up
       * stacked or swapped, so compare the whole set instead.
       */
      const finalValues = committedValues.current;
      const hasChanged =
        slideStartValues.current.toString() !== finalValues.toString();

      if (hasChanged) {
        onValueChangeComplete?.(finalValues);
      }
    };

    /**
     * Outside a drag the ref only mirrors what is rendered, so a controlled
     * update or a form reset reaches it. During one it must not: a controlled
     * parent can re-render with the value it has not applied yet, which would
     * hand the drag back its own starting point and swallow the completion.
     */
    useEffect(() => {
      if (activePointerId.current !== null) return;

      committedValues.current = values;
    });

    const initialValuesRef = useRef(values);

    useEffect(() => {
      const form = node?.closest('form');
      if (form) {
        const reset = () => setValues(initialValuesRef.current);
        form.addEventListener('reset', reset);
        return () => form.removeEventListener('reset', reset);
      }
    }, [node, setValues]);

    return (
      <FlexBox
        as="span"
        flexDirection="column"
        ref={forwardedRef}
        {...props}
        sx={[{ width: '100%' }, props.sx]}
      >
        {typeof title !== 'undefined' && (
          <FlexBox
            as={Typography}
            gap="4px"
            data-role="slider-title"
            align="center"
            display="block"
            variant="headline2"
            weight="bold"
            alignItems="center"
            color={
              disabled
                ? 'semantic.foreground.disable.primary'
                : 'semantic.foreground.neutral.primary'
            }
            sx={{ margin: '0 auto 32px auto' }}
          >
            {typeof title === 'function'
              ? (title({ values, disabled, min, max }) as ReactNode)
              : title}
          </FlexBox>
        )}

        <Box
          sx={sliderProgressWrapperStyle({ disabled })}
          data-role="slider-progress-wrapper"
          as="span"
          ref={setNode}
          onKeyDown={composeEventHandlers(onKeyDown, (e) => {
            if (disabled) return;

            if (e.key === 'Home') {
              e.preventDefault();
              handleValueChange(min, 0, true);
            } else if (e.key === 'End') {
              e.preventDefault();
              handleValueChange(max, values.length - 1, true);
            } else if (PAGE_KEYS.concat(ARROW_KEYS).includes(e.key)) {
              e.preventDefault();
              const isPageKey = PAGE_KEYS.includes(e.key);
              const isSkipKey =
                isPageKey || (e.shiftKey && ARROW_KEYS.includes(e.key));
              const multiplier = isSkipKey ? 10 : 1;
              const atIndex = currentFocusedIndex.current;
              const newValue = values[atIndex]!;

              const stepInDirection =
                step *
                multiplier *
                (['Home', 'PageDown', 'ArrowDown', 'ArrowLeft'].includes(e.key)
                  ? -1
                  : 1);
              handleValueChange(newValue + stepInDirection, atIndex, true);
            }
          })}
          onPointerDown={composeEventHandlers(onPointerDown, (event) => {
            if (disabled) return;

            /**
             * A touch device happily starts a second pointer mid-drag. Letting
             * it through would reset the drag origin and teleport the thumb
             * under the finger that is already dragging. The *same* pointer
             * pressing again means we missed its release, so let it take the
             * drag over rather than deadlocking the slider.
             */
            if (
              activePointerId.current !== null &&
              activePointerId.current !== event.pointerId
            ) {
              return;
            }

            activePointerId.current = event.pointerId;
            slideStartValues.current = values;
            committedValues.current = values;

            const target = event.target as HTMLElement;
            target.setPointerCapture(event.pointerId);
            event.preventDefault();

            const closestThumb = target.closest<HTMLSpanElement>(
              '[data-role="slider-thumb"]',
            );

            if (closestThumb && thumbRefs.current.has(closestThumb)) {
              closestThumb.focus();
            } else {
              const newValue = getValueFromPointer(event.clientX);
              if (newValue === undefined) return;

              const closestIndex = getClosestThumbIndex(values, newValue);
              handleValueChange(newValue, closestIndex);
            }
          })}
          onPointerMove={composeEventHandlers(onPointerMove, (event) => {
            if (disabled || activePointerId.current !== event.pointerId) return;

            /**
             * A release can go missing entirely — the button comes up outside
             * the window, the window loses focus mid-drag, the captured node
             * is torn out from under us. `buttons` is the ground truth for
             * "still held", so trust it over our own bookkeeping instead of
             * trailing a pointer that was let go a long time ago.
             */
            if (event.buttons === 0) {
              endSlide(event);
              return;
            }

            const newValue = getValueFromPointer(event.clientX);
            if (newValue === undefined) return;

            handleValueChange(newValue, currentFocusedIndex.current);
          })}
          onPointerUp={composeEventHandlers(onPointerUp, endSlide)}
          onPointerCancel={composeEventHandlers(onPointerCancel, endSlide)}
        >
          <Box sx={sliderProgressStyle} data-role="slider-progress-range">
            <Box
              sx={sliderProgressRangeStyle}
              data-role="slider-progress"
              style={{
                left: `${values.length > 1 ? convertValueToPercentage(Math.min(...values), min, max) : 0}%`,
                right: `${100 - convertValueToPercentage(Math.max(...values), min, max)}%`,
              }}
            />
          </Box>

          {values.map((v, index) => (
            <SliderThumb
              disabled={disabled}
              name={name}
              key={index}
              length={values.length}
              value={v}
              min={min}
              max={max}
              aria-labelledby={labelId}
              onFocus={() => (currentFocusedIndex.current = index)}
              thumbs={thumbRefs.current}
            />
          ))}
        </Box>

        {typeof label !== 'undefined' && (
          <Box
            data-role="slider-label-wrapper"
            sx={{ position: 'relative', height: '20px', marginTop: '8px' }}
          >
            {values.map((v, i) => {
              const render =
                typeof label === 'function'
                  ? (label({
                      value: v,
                      index: i,
                      min,
                      max,
                      disabled,
                    }) as ReactNode)
                  : label;

              if (!render) {
                return null;
              }

              return (
                <Typography
                  data-role="slider-label"
                  variant="label1"
                  weight="medium"
                  key={i}
                  display="inline-block"
                  style={{
                    left: `${convertValueToPercentage(values[i] ?? 0, min, max)}%`,
                    transform: `translateX(-${convertValueToPercentage(values[i] ?? 0, min, max)}%)`,
                  }}
                  sx={{
                    position: 'absolute',
                    width: 'max-content',
                  }}
                  color={
                    disabled
                      ? 'semantic.foreground.disable.primary'
                      : 'semantic.foreground.neutral.primary'
                  }
                >
                  {render}
                </Typography>
              );
            })}
          </Box>
        )}
      </FlexBox>
    );
  },
);

Slider.displayName = 'Slider';

const SliderThumb = ({
  name,
  disabled,
  min,
  max,
  value,
  length,
  thumbs,
  ...props
}: DefaultComponentPropsInternal<SliderThumbProps, 'span'>) => {
  const [thumb, setThumb] = useState<HTMLSpanElement | null>(null);
  const isFormControl = thumb ? Boolean(thumb.closest('form')) : true;

  useEffect(() => {
    if (thumb) {
      thumbs.add(thumb);

      return () => {
        thumbs.delete(thumb);
      };
    }
  }, [thumb, thumbs]);

  return (
    <>
      <Box
        ref={setThumb}
        as="span"
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : 0}
        style={{
          left: convertValueToPercentage(value, min, max) + '%',
          transform: `translateX(${convertValueToPercentage(value, min, max) * -1}%)`,
        }}
        data-role="slider-thumb"
        sx={sliderThumbStyle}
        {...props}
        onPointerDown={composeEventHandlers(props.onPointerDown, () => {
          thumb?.focus();
        })}
      >
        <Box
          data-role="slider-thumb-interaction"
          as="span"
          sx={sliderThumbInteractionStyle}
        />

        {isFormControl && (
          <VirtualValueInput
            // The browser clamps the native value when the bounds change and does
            // not restore it, so remount to start again from the thumb's value.
            key={`${min}:${max}`}
            type="range"
            name={name && length > 1 ? `${name}[]` : name}
            // Without its own bounds the native input falls back to 0-100 in
            // steps of 1 and submits a different value from the thumb.
            min={min}
            max={max}
            step="any"
            value={value}
            defaultValue={value}
          />
        )}
      </Box>
    </>
  );
};

SliderThumb.displayName = 'SliderThumb';

export { Slider };

export type { SliderProps, SliderLabelProps, SliderTitleProps };
