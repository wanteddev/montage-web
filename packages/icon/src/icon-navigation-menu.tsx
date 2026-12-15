import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 모바일 환경 하단의 내비게이션 바에 들어가는 아이콘입니다.
 * 키워드: 메뉴 내비게이션, Menu, Hamburger, Three lines
 */
const IconNavigationMenu = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M20.103 17.301C20.545 17.301 20.903 17.659 20.903 18.101C20.903 18.543 20.545 18.901 20.103 18.901H3.90303C3.46103 18.901 3.10303 18.543 3.10303 18.101C3.10303 17.659 3.46103 17.301 3.90303 17.301H20.103ZM20.103 11.201C20.545 11.201 20.903 11.559 20.903 12C20.903 12.442 20.545 12.801 20.103 12.801H3.90303C3.46103 12.801 3.10303 12.442 3.10303 12C3.10303 11.559 3.46103 11.201 3.90303 11.201H20.103ZM20.103 5.101C20.545 5.101 20.903 5.459 20.903 5.901C20.903 6.343 20.545 6.701 20.103 6.701H3.90303C3.46103 6.701 3.10303 6.343 3.10303 5.901C3.10303 5.459 3.46103 5.101 3.90303 5.101H20.103Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconNavigationMenu;
