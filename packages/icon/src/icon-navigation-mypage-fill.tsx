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
const IconNavigationMypageFill = forwardRef<SVGSVGElement, Props>(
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
          d="M12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2ZM12.001 14.2C10.088 14.2 8.391 14.693 7.162 15.761C6.621 16.231 6.189 16.797 5.874 17.447C7.376 19.135 9.563 20.2 12 20.2C14.437 20.2 16.625 19.135 18.127 17.447C17.812 16.797 17.38 16.231 16.839 15.761C15.61 14.693 13.914 14.2 12.001 14.2ZM12 6.7C10.509 6.7 9.3 7.909 9.3 9.4C9.3 10.891 10.509 12.1 12 12.1C13.491 12.1 14.7 10.891 14.7 9.4C14.7 7.909 13.491 6.7 12 6.7Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="currentColor"
        />
      </Box>
    );
  },
);

export default IconNavigationMypageFill;
