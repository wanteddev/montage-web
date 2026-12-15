import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 깃발을 표현합니다.
 * 키워드: 휘날림, Milestone, 마일스톤
 * 속성: Outlined
 */
const IconFlag = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M5.375 2.17635C7.57869 1.442 9.97979 1.5751 12.0889 2.54842L13.1016 3.01619C14.6064 3.71063 16.2727 3.98046 17.9199 3.79744L19.6523 3.60506C19.9067 3.57685 20.1618 3.65808 20.3525 3.82869C20.5432 3.99933 20.6522 4.24377 20.6523 4.49959V14.9332C20.6523 16.2833 19.6367 17.4176 18.2949 17.567L18.1182 17.5865C16.145 17.8057 14.1492 17.4819 12.3467 16.65L11.9707 16.4762C9.86877 15.506 7.47552 15.374 5.2793 16.106L5.15234 16.148V20.9996C5.15234 21.4966 4.74894 21.8999 4.25195 21.9C3.7549 21.9 3.35156 21.4966 3.35156 20.9996V4.98299C3.35174 3.70995 4.16726 2.57893 5.375 2.17635ZM11.335 4.18318C9.64143 3.40156 7.71286 3.29459 5.94336 3.88435C5.47083 4.04203 5.15252 4.48485 5.15234 4.98299V14.2613C7.65938 13.5423 10.3473 13.7452 12.7246 14.8424L13.1016 15.0162C14.6064 15.7106 16.2727 15.9805 17.9199 15.7974L18.0957 15.7779C18.5261 15.73 18.8516 15.3662 18.8516 14.9332V5.50447L18.1182 5.5865C16.145 5.8057 14.1492 5.48192 12.3467 4.64998L11.335 4.18318Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconFlag;
