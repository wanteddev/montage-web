import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 새 정보와 관련한 내용을 표현할 때 사용합니다.
 * 키워드: 노티피케이션, 벨, 알람, Ring, Bell, Alarm Center, Notification, Noti, Notify
 * 속성: Solid
 */
const IconBellFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M15.0537 19.9502C14.4559 21.0237 13.3101 21.75 11.9941 21.75C10.6784 21.7499 9.53336 21.0234 8.93549 19.9502H15.0537Z"
        fill="currentColor"
      />
      <path
        d="M11.9999 2.25C13.8829 2.25003 15.689 2.99859 17.0205 4.33008C18.3519 5.66158 19.1005 7.46758 19.1005 9.35059V10.3506C19.1006 13.1414 19.9262 14.6215 20.7656 15.5449C21.2794 16.0831 21.3327 16.8074 21.0624 17.375C20.7947 17.9371 20.2119 18.3505 19.4999 18.3506H4.49995C3.78801 18.3505 3.20518 17.9371 2.93745 17.375C2.6672 16.8075 2.72155 16.0831 3.2353 15.5449C4.07474 14.6215 4.9003 13.1415 4.90034 10.3506V9.35059C4.90034 7.46763 5.64804 5.66157 6.97944 4.33008C8.3109 2.99864 10.117 2.25004 11.9999 2.25Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconBellFill;
