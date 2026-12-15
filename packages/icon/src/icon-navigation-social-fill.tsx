import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 모바일 환경 하단의 내비게이션 바에 들어가는 아이콘입니다.
 * 키워드: 소셜 내비게이션, Social navigation
 */
const IconNavigationSocialFill = forwardRef<SVGSVGElement, Props>(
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
          d="M12.0492 10.849C14.1212 8.777 17.4132 8.577 19.7212 10.38C21.9342 12.109 22.5772 15.158 21.2982 17.62L21.6932 18.958C21.7432 19.13 21.7842 19.331 21.7752 19.539C21.7652 19.753 21.6992 20.037 21.4682 20.268C21.2372 20.498 20.9542 20.565 20.7402 20.574C20.5312 20.583 20.3302 20.542 20.1582 20.491L18.8212 20.098C16.3592 21.377 13.3092 20.734 11.5802 18.521C9.77718 16.212 9.97718 12.92 12.0492 10.849Z"
          fill="currentColor"
        />
        <path
          d="M5.04819 4.904C8.05618 2.555 12.3042 2.735 15.1002 5.281L15.3652 5.535C15.9202 6.09 16.3732 6.711 16.7272 7.372C14.5832 7.21 12.3962 7.957 10.7772 9.576C8.28819 12.065 7.86119 15.895 9.62719 18.846C8.43919 18.812 7.24618 18.509 6.14518 17.914L3.84419 18.592C3.67219 18.643 3.47019 18.684 3.26119 18.675C3.04719 18.665 2.76319 18.599 2.53219 18.368C2.30219 18.138 2.23519 17.854 2.22619 17.64C2.21719 17.431 2.25819 17.229 2.30919 17.057L2.98619 14.755C1.18719 11.425 2.03919 7.256 5.04819 4.904Z"
          fill="currentColor"
        />
      </Box>
    );
  },
);

export default IconNavigationSocialFill;
