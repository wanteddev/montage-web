import {
  IconChevronDownThickSmall,
  IconChevronUpThickSmall,
} from '@montage-ui/icon';
import { composeEventHandlers } from '@radix-ui/primitive';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import { useCallbackRef } from '@radix-ui/react-use-callback-ref';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { useSize } from '@radix-ui/react-use-size';
import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import useResizeObserver from '../../hooks/internal/use-resize-observer';
import { FlexBox } from '../flex-box';
import { FormFieldLayoutProvider } from '../form-control/contexts';
import { useFormFieldSize } from '../form-control/hooks';
import { Menu, MenuContent, MenuList, MenuTrigger } from '../menu';
import { SelectContent } from '../select';
import { SelectProvider } from '../select/context';
import { convertChildrenToData } from '../select/helpers';
import { selectIconStyle, selectStyle, selectTextStyle } from '../select/style';
import { Typography } from '../typography';
import { VirtualValueInput } from '../virtual-input';

import { customSelectMultipleRenderWrapperStyle } from './style';

import type { SelectMultipleProps } from './types';
import type { DefaultComponentPropsInternal } from '@montage-ui/engine';
import type { UIEventHandler } from 'react';

const SelectMultiple = forwardRef<
  HTMLDivElement,
  DefaultComponentPropsInternal<SelectMultipleProps, 'div'>
>(
  (
    {
      status = 'normal',
      disabled,
      defaultValue = [],
      value: valueProp,
      onChange,
      placeholder,
      children,
      open: openProp,
      defaultOpen,
      onOpenChange,
      size,
      allSelectedLabel,
      leadingContent,
      render,
      width,
      height,
      enableMenuActionArea,
      overflow = false,
      menuValue: menuValueProp,
      onMenuValueChange,
      contentProps,
      xs,
      sm,
      md,
      lg,
      xl,
      ...props
    },
    forwardedRef,
  ) => {
    const { size: resolvedSize, ...resolvedResponsive } = useFormFieldSize(
      size,
      { xs, sm, md, lg, xl },
    );

    const [node, setNode] = useState<HTMLDivElement | null>(null);
    const composedRefs = useComposedRefs<HTMLDivElement>(forwardedRef, setNode);

    const [renderWrapperNode, setRenderWrapperNode] =
      useState<HTMLDivElement | null>(null);

    const { width: contentWidth } = useSize(node) || {};

    const [isScrollableLeft, setIsScrollableLeft] = useState(false);
    const [isScrollableRight, setIsScrollableRight] = useState(false);

    const [menuValue = [], setMenuValue] = useControllableState({
      prop: menuValueProp,
      defaultProp: defaultValue,
      onChange: onMenuValueChange,
    });

    const [value = [], setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue,
      onChange: (v) => {
        setMenuValue(v);
        onChange?.(v);
      },
    });

    const [openState, setOpenState] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: (v) => {
        setMenuValue(value);
        onOpenChange?.(v);
      },
    });
    const open = openState && !disabled;

    const handleOnScroll: UIEventHandler<HTMLDivElement> = useCallback(
      (e) => {
        const target = e.target as Element;

        const { scrollLeft, scrollWidth, clientWidth } = target;

        setIsScrollableLeft(scrollLeft > 0);

        if (scrollWidth - scrollLeft <= clientWidth + 1) {
          setIsScrollableRight(false);
        } else if (scrollWidth !== clientWidth) {
          setIsScrollableRight(true);
        }
      },
      [setIsScrollableLeft, setIsScrollableRight],
    );

    const handleResize = useCallback(() => {
      const target = renderWrapperNode;
      if (!target) {
        return;
      }

      const { scrollLeft, scrollWidth, clientWidth } = target;

      setIsScrollableLeft(scrollLeft > 0);

      if (scrollWidth - scrollLeft <= clientWidth + 1) {
        setIsScrollableRight(false);
      } else if (scrollWidth !== clientWidth) {
        setIsScrollableRight(true);
      }
    }, [renderWrapperNode, setIsScrollableLeft, setIsScrollableRight]);

    useResizeObserver(renderWrapperNode, handleResize);

    // Once it overflows, more content scrolls further without resizing it.
    useEffect(() => {
      if (!renderWrapperNode || typeof MutationObserver === 'undefined') {
        return;
      }

      const observer = new MutationObserver(handleResize);

      observer.observe(renderWrapperNode, {
        subtree: true,
        childList: true,
        characterData: true,
      });

      return () => observer.disconnect();
    }, [renderWrapperNode, handleResize]);

    const shouldShowPlaceholder = useMemo(
      () =>
        Array.isArray(value) || typeof value === 'string'
          ? value.length === 0
          : !Boolean(value) && value !== 0,
      [value],
    );

    const optionList = useMemo(() => {
      return convertChildrenToData(children);
    }, [children]);

    const isAllSelected =
      (Array.isArray(value) || typeof value === 'string') &&
      optionList.length === value.length;
    const shouldShowAllSelectedLabel =
      isAllSelected && Boolean(allSelectedLabel);

    const label = useMemo(() => {
      return convertChildrenToData(children)
        .filter((v) => value.includes(v.value))
        .map(({ label: labelValue }) => labelValue);
    }, [value, children]);

    const isFormControl = node ? Boolean(node.closest('form')) : true;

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
      <SelectProvider
        onOpenChange={setOpenState}
        enableMenuActionArea={enableMenuActionArea}
        value={value}
        isMultiple
      >
        {isFormControl && (
          <VirtualValueInput
            name={props.name}
            // oxlint-disable-next-line @typescript-eslint/no-unnecessary-condition
            value={Array.isArray(value) ? value.join(',') : (value ?? '')}
            aria-invalid={status === 'negative'}
            disabled={disabled}
            tabIndex={-1}
          />
        )}

        <Menu
          value={enableMenuActionArea ? menuValue : value}
          onValueChange={useCallbackRef(
            (v: string | Array<string> | undefined) => {
              if (!Array.isArray(v) && process.env.NODE_ENV !== 'production') {
                throw new Error(
                  'SelectMultiple 값에 오류가 발생했습니다. radio를 사용하였거나 value가 Array 형식이 아닌지 확인해주세요.',
                );
              }

              if (enableMenuActionArea) {
                setMenuValue(v as Array<string>);
              } else {
                setValue(v as Array<string>);
              }
            },
          )}
          open={open}
          onOpenChange={setOpenState}
        >
          <MenuTrigger>
            <FlexBox
              ref={composedRefs}
              gap="8px"
              alignItems="flex-start"
              aria-invalid={status === 'negative'}
              aria-disabled={disabled}
              tabIndex={disabled ? -1 : 0}
              role="combobox"
              data-placeholder={shouldShowPlaceholder}
              {...props}
              onKeyDown={composeEventHandlers(props.onKeyDown, (e) => {
                if (
                  (e.key === 'Enter' || e.key === ' ') &&
                  (e.target as HTMLElement) === node
                ) {
                  e.preventDefault();
                  e.currentTarget.click();
                }
              })}
              sx={[
                selectStyle({
                  size: resolvedSize,
                  disabled,
                  status,
                  width,
                  height,
                  overflow,
                  ...resolvedResponsive,
                  ...props,
                }),
                props.sx,
              ]}
            >
              <FlexBox gap="2px" data-role="select-multiple-wrapper">
                {Boolean(leadingContent) && (
                  <FormFieldLayoutProvider
                    size={resolvedSize}
                    responsive={resolvedResponsive}
                  >
                    {leadingContent}
                  </FormFieldLayoutProvider>
                )}

                {shouldShowPlaceholder && (
                  <Typography
                    data-role="select-multiple-placeholder"
                    noWrap={!overflow}
                    sx={selectTextStyle}
                  >
                    {placeholder}
                  </Typography>
                )}

                {typeof render === 'undefined' && !shouldShowPlaceholder && (
                  <Typography
                    data-role="select-multiple-values"
                    noWrap={!overflow}
                    sx={selectTextStyle}
                  >
                    {shouldShowAllSelectedLabel
                      ? allSelectedLabel
                      : label.join(', ')}
                  </Typography>
                )}

                {typeof render === 'function' && !shouldShowPlaceholder && (
                  <FlexBox
                    flex="1"
                    data-role="select-multiple-chip-wrapper"
                    sx={customSelectMultipleRenderWrapperStyle({
                      overflow,
                      isScrollableLeft,
                      isScrollableRight,
                    })}
                  >
                    <FlexBox
                      ref={setRenderWrapperNode}
                      data-role="select-multiple-chip-render-wrapper"
                      flexWrap={overflow ? 'wrap' : 'nowrap'}
                      onScrollCapture={handleOnScroll}
                    >
                      {shouldShowAllSelectedLabel
                        ? allSelectedLabel
                        : render(label, value)}
                    </FlexBox>
                  </FlexBox>
                )}

                <SelectContent
                  variant="icon"
                  data-variant="select-multiple-chevron"
                >
                  {open ? (
                    <IconChevronUpThickSmall
                      sx={selectIconStyle({ disabled })}
                    />
                  ) : (
                    <IconChevronDownThickSmall
                      sx={selectIconStyle({ disabled })}
                    />
                  )}
                </SelectContent>
              </FlexBox>
            </FlexBox>
          </MenuTrigger>

          <MenuContent
            offset={8}
            {...contentProps}
            sx={[
              { width: contentWidth ?? '320px', minWidth: '140px' },
              contentProps?.sx,
            ]}
          >
            <MenuList
              role="listbox"
              sx={enableMenuActionArea ? { paddingBottom: '0px' } : undefined}
            >
              {children}
            </MenuList>
          </MenuContent>
        </Menu>
      </SelectProvider>
    );
  },
);

SelectMultiple.displayName = 'SelectMultiple';

export { SelectMultiple };

export type { SelectMultipleProps };
