import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 아래쪽 방향의 꺾쇠를 표현합니다. 굵기와 사이즈 옵션을 조절할 수 있습니다.
 * 키워드: Chevron, Arrow, Down, Bottom, 꺾쇠, 아래, 화살표, 표시, 하단
 * 속성: Outlined
 */
const IconChevronDown = forwardRef<SVGSVGElement, Props>((props, ref) => {
  return (
    <Box
      as="svg"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      ref={ref}
      {...props}
    >
      <path
        d="M19.3613 7.86321C19.7127 7.51174 20.2832 7.51174 20.6347 7.86321C20.9862 8.21469 20.9862 8.78518 20.6347 9.13665L12.6347 17.1367C12.4659 17.3054 12.2367 17.4003 11.998 17.4003C11.7593 17.4003 11.53 17.3054 11.3613 17.1367L3.36126 9.13665C3.00979 8.78518 3.00979 8.21469 3.36126 7.86321C3.71273 7.51174 4.28322 7.51174 4.63469 7.86321L11.998 15.2265L19.3613 7.86321Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconChevronDown;
