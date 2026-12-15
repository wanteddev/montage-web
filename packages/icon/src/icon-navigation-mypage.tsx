import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 모바일 환경 하단의 내비게이션 바에 들어가는 아이콘입니다. 회원이 등록한 프로필 이미지가 있을 경우 그 이미지를 보여줍니다.
 * 키워드: 마이원티드, 마이페이지, My wanted page
 */
const IconNavigationMypage = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M12.003 5.901C13.936 5.901 15.503 7.468 15.503 9.401C15.503 11.334 13.936 12.901 12.003 12.901C10.071 12.901 8.503 11.334 8.503 9.401C8.503 7.468 10.071 5.901 12.003 5.901ZM12.003 7.5C10.954 7.501 10.104 8.352 10.104 9.401C10.104 10.45 10.954 11.301 12.003 11.301C13.053 11.301 13.904 10.45 13.904 9.401C13.904 8.352 13.053 7.5 12.003 7.5Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
      />
      <path
        d="M12.003 2.101C17.471 2.101 21.904 6.533 21.904 12C21.904 17.468 17.471 21.901 12.003 21.901C6.536 21.901 2.104 17.468 2.104 12C2.104 6.533 6.536 2.101 12.003 2.101ZM12.004 15.8C10.348 15.8 9.069 16.228 8.215 16.969C7.718 17.401 7.331 17.97 7.099 18.695C8.473 19.703 10.168 20.301 12.003 20.301C13.838 20.301 15.533 19.704 16.907 18.696C16.675 17.971 16.291 17.402 15.793 16.969C14.94 16.228 13.661 15.8 12.004 15.8ZM12.003 3.701C7.42 3.701 3.704 7.417 3.704 12C3.704 14.134 4.509 16.079 5.832 17.549C6.15 16.856 6.597 16.256 7.166 15.761C8.395 14.693 10.091 14.201 12.004 14.201C13.917 14.201 15.613 14.693 16.842 15.761C17.411 16.255 17.856 16.856 18.174 17.549C19.497 16.079 20.304 14.134 20.304 12C20.304 7.416 16.587 3.701 12.003 3.701Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconNavigationMypage;
