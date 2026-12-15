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
const IconNavigationMenuFill = forwardRef<SVGSVGElement, Props>(
  (props, ref) => {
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
          d="M20.1001 16.8C20.8181 16.8 21.4001 17.382 21.4001 18.1C21.4001 18.818 20.8181 19.4 20.1001 19.4H3.9001C3.1821 19.4 2.6001 18.818 2.6001 18.1C2.6001 17.382 3.1821 16.8 3.9001 16.8H20.1001ZM20.1001 10.7C20.8181 10.7 21.4001 11.282 21.4001 11.999C21.4001 12.717 20.8181 13.3 20.1001 13.3H3.9001C3.1821 13.3 2.6001 12.717 2.6001 11.999C2.6001 11.282 3.1821 10.7 3.9001 10.7H20.1001ZM20.1001 4.60001C20.8181 4.60001 21.4001 5.18201 21.4001 5.90001C21.4001 6.61801 20.8181 7.20001 20.1001 7.20001H3.9001C3.1821 7.20001 2.6001 6.61801 2.6001 5.90001C2.6001 5.18201 3.1821 4.60001 3.9001 4.60001H20.1001Z"
          fill="currentColor"
        />
      </Box>
    );
  },
);

export default IconNavigationMenuFill;
