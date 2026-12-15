import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 오른쪽 정렬을 표현합니다.
 * 키워드: Paragraph, 얼라인, Align, 오른쪽 정렬, Right
 * 속성: Outlined
 */
const IconAlignRight = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M20.002 17.3496C20.499 17.3496 20.9023 17.7529 20.9023 18.25C20.9023 18.7471 20.499 19.1504 20.002 19.1504H9.50195C9.0049 19.1504 8.60156 18.7471 8.60156 18.25C8.60156 17.7529 9.0049 17.3496 9.50195 17.3496H20.002Z"
        fill="currentColor"
      />
      <path
        d="M20.002 13.1826C20.4989 13.1826 20.9022 13.5861 20.9023 14.083C20.9023 14.5801 20.499 14.9834 20.002 14.9834H4.00195C3.5049 14.9834 3.10156 14.5801 3.10156 14.083C3.10173 13.5861 3.505 13.1826 4.00195 13.1826H20.002Z"
        fill="currentColor"
      />
      <path
        d="M20.002 9.0166C20.499 9.0166 20.9023 9.41994 20.9023 9.91699C20.9022 10.4139 20.4989 10.8174 20.002 10.8174H9.50195C9.005 10.8174 8.60173 10.4139 8.60156 9.91699C8.60156 9.41994 9.0049 9.0166 9.50195 9.0166H20.002Z"
        fill="currentColor"
      />
      <path
        d="M20.002 4.84961C20.499 4.84961 20.9023 5.25294 20.9023 5.75C20.9023 6.24706 20.499 6.65039 20.002 6.65039H4.00195C3.5049 6.65039 3.10156 6.24706 3.10156 5.75C3.10156 5.25294 3.5049 4.84961 4.00195 4.84961H20.002Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconAlignRight;
