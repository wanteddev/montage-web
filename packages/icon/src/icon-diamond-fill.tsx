import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 다이아몬드를 표현합니다.
 * 키워드: 보석, Jewelry, 주얼리
 * 속성: Solid
 */
const IconDiamondFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M11.083 10.8689V21.2996C10.9024 21.2032 10.7378 21.0866 10.5879 20.9617C10.2375 20.6696 9.85795 20.2494 9.4375 19.7869L2.54297 12.2029C2.20504 11.8312 1.89164 11.4886 1.67188 11.1755C1.60401 11.0788 1.54039 10.9765 1.48242 10.8689H11.083Z"
        fill="currentColor"
      />
      <path
        d="M22.5176 10.8689C22.4597 10.9765 22.396 11.0788 22.3281 11.1755C22.1084 11.4886 21.795 11.8311 21.457 12.2029L14.5615 19.7869C14.1411 20.2493 13.7625 20.6695 13.4121 20.9617C13.2659 21.0835 13.106 21.1977 12.9307 21.2927V10.8689H22.5176Z"
        fill="currentColor"
      />
      <path
        d="M18.332 3.79175C18.4243 3.89864 18.513 4.00698 18.6006 4.11206L21.5547 7.65698C21.8763 8.04293 22.1749 8.39826 22.3809 8.72046C22.4419 8.81594 22.4992 8.91617 22.5508 9.02124H13.9746L18.332 3.79175Z"
        fill="currentColor"
      />
      <path
        d="M10.0322 9.02124H1.44922C1.50089 8.91622 1.55811 8.81593 1.61914 8.72046C1.82519 8.39824 2.12367 8.04296 2.44531 7.65698L5.39844 4.11206C5.48713 4.00563 5.57732 3.89602 5.6709 3.78784L10.0322 9.02124Z"
        fill="currentColor"
      />
      <path
        d="M16.3203 2.86597C16.4412 2.86751 16.563 2.8733 16.6846 2.88354L12.0029 8.50171L7.31934 2.88354C7.439 2.87359 7.55875 2.86751 7.67773 2.86597H16.3203Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconDiamondFill;
