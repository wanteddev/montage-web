import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 왼쪽 정렬을 표현합니다.
 * 키워드: Paragraph, 얼라인, Align, Left Align, 왼쪽 정렬, Right
 * 속성: Outlined
 */
const IconAlignLeft = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M14.502 17.3496C14.999 17.3496 15.4023 17.7529 15.4023 18.25C15.4023 18.7471 14.999 19.1504 14.502 19.1504H4.00195C3.5049 19.1504 3.10156 18.7471 3.10156 18.25C3.10156 17.7529 3.5049 17.3496 4.00195 17.3496H14.502Z"
        fill="currentColor"
      />
      <path
        d="M20.002 13.1826C20.4989 13.1826 20.9022 13.5861 20.9023 14.083C20.9023 14.5801 20.499 14.9834 20.002 14.9834H4.00195C3.5049 14.9834 3.10156 14.5801 3.10156 14.083C3.10173 13.5861 3.505 13.1826 4.00195 13.1826H20.002Z"
        fill="currentColor"
      />
      <path
        d="M14.502 9.0166C14.999 9.0166 15.4023 9.41994 15.4023 9.91699C15.4022 10.4139 14.9989 10.8174 14.502 10.8174H4.00195C3.505 10.8174 3.10173 10.4139 3.10156 9.91699C3.10156 9.41994 3.5049 9.0166 4.00195 9.0166H14.502Z"
        fill="currentColor"
      />
      <path
        d="M20.002 4.84961C20.499 4.84961 20.9023 5.25294 20.9023 5.75C20.9023 6.24706 20.499 6.65039 20.002 6.65039H4.00195C3.5049 6.65039 3.10156 6.24706 3.10156 5.75C3.10156 5.25294 3.5049 4.84961 4.00195 4.84961H20.002Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconAlignLeft;
