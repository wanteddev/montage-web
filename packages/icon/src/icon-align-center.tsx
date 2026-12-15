import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 가운데 정렬을 표현합니다.
 * 키워드: Paragraph, 얼라인, 중앙정렬, Align
 * 속성: Outlined
 */
const IconAlignCenter = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M17.252 17.3496C17.749 17.3496 18.1523 17.7529 18.1523 18.25C18.1523 18.7471 17.749 19.1504 17.252 19.1504H6.75195C6.2549 19.1504 5.85156 18.7471 5.85156 18.25C5.85156 17.7529 6.2549 17.3496 6.75195 17.3496H17.252Z"
        fill="currentColor"
      />
      <path
        d="M20.002 13.1826C20.4989 13.1826 20.9022 13.5861 20.9023 14.083C20.9023 14.5801 20.499 14.9834 20.002 14.9834H4.00195C3.5049 14.9834 3.10156 14.5801 3.10156 14.083C3.10173 13.5861 3.505 13.1826 4.00195 13.1826H20.002Z"
        fill="currentColor"
      />
      <path
        d="M17.252 9.0166C17.749 9.0166 18.1523 9.41994 18.1523 9.91699C18.1522 10.4139 17.7489 10.8174 17.252 10.8174H6.75195C6.255 10.8174 5.85173 10.4139 5.85156 9.91699C5.85156 9.41994 6.2549 9.0166 6.75195 9.0166H17.252Z"
        fill="currentColor"
      />
      <path
        d="M20.002 4.84961C20.499 4.84961 20.9023 5.25294 20.9023 5.75C20.9023 6.24706 20.499 6.65039 20.002 6.65039H4.00195C3.5049 6.65039 3.10156 6.24706 3.10156 5.75C3.10156 5.25294 3.5049 4.84961 4.00195 4.84961H20.002Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconAlignCenter;
