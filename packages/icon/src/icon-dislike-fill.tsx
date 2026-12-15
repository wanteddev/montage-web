import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 내용을 비추천할 때 사용합니다.
 * 키워드: 반대, Thumbs Down, 노따봉, Bad
 * 속성: Solid
 */
const IconDislikeFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M16.944 14.1996H16.9283L13.7897 20.3109C13.4146 21.0517 12.6768 21.3998 11.9889 21.3998C10.3701 21.3997 9.0575 20.0868 9.05726 18.4681V15.3998H5.2887C4.80984 15.4047 4.33495 15.3047 3.89808 15.1068C3.45708 14.9078 3.06464 14.6144 2.74964 14.2474C2.4348 13.8805 2.2048 13.4476 2.07483 12.9818C1.94787 12.5189 1.92366 12.0318 2.00159 11.558L2.00061 11.557L3.00061 5.35581L3.00159 5.34995C3.13259 4.57295 3.53819 3.86762 4.14319 3.36362C4.74509 2.86275 5.50587 2.59403 6.2887 2.59995H16.944V14.1996Z"
        fill="currentColor"
      />
      <path
        d="M20.191 2.59995C20.695 2.59995 21.1788 2.79971 21.5348 3.15561C21.8907 3.51155 22.0923 3.99547 22.0924 4.49936V12.2992C22.0924 12.8022 21.8908 13.2869 21.5348 13.6429C21.1788 13.9998 20.6949 14.1996 20.191 14.1996H18.7448V2.59995H20.191Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconDislikeFill;
