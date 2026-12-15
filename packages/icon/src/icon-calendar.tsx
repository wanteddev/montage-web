import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 일정과 관련한 기능을 표시할 때 사용합니다.
 * 키워드: Monthly, 캘린더, 달력
 * 속성: Outlined
 */
const IconCalendar = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M15.499 1.50586C15.9959 1.506 16.3994 1.90934 16.3994 2.40625V3.50586H17.7471C19.6248 3.50586 21.1475 5.02848 21.1475 6.90625V18.4053C21.1475 20.283 19.6248 21.8057 17.7471 21.8057H6.24805C4.3704 21.8055 2.84766 20.283 2.84766 18.4053V6.90625C2.84766 5.02857 4.3704 3.506 6.24805 3.50586H7.59766V2.40625C7.59772 1.90925 8.00103 1.50586 8.49805 1.50586C8.99504 1.50589 9.39837 1.90927 9.39844 2.40625V3.50586H14.5986V2.40625C14.5987 1.90925 15.002 1.50586 15.499 1.50586ZM4.64844 11.0566V18.4053C4.64844 19.2888 5.36451 20.0047 6.24805 20.0049H17.7471C18.6307 20.0049 19.3467 19.2889 19.3467 18.4053V11.0566H4.64844ZM6.24805 5.30664C5.36451 5.30678 4.64844 6.02268 4.64844 6.90625V9.25586H19.3467V6.90625C19.3467 6.02259 18.6307 5.30664 17.7471 5.30664H16.3994V6.40625C16.3993 6.90311 15.9959 7.30552 15.499 7.30566C15.002 7.30566 14.5988 6.9032 14.5986 6.40625V5.30664H9.39844V6.40625C9.39832 6.90318 8.995 7.30563 8.49805 7.30566C8.00107 7.30566 7.59778 6.9032 7.59766 6.40625V5.30664H6.24805Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconCalendar;
